import cartRepository from "../database/repositories/CartRepository";
import { CartMapper, CartDTO, CartItemAddDTO, CartItemUpdateDTO } from "../core/dtos/CartDTO";
import cartDetailService from "./cartDetailService";
import productService from "./productService";
import emailService from "./emailService";
import { emailConfig } from "../core/config/emailConfig";
import { Transaction, QueryTypes } from "sequelize";
import { ICartService, CartStatusDTO } from "./interfaces/ICartService";
import { sequelize } from "../core/config/database";

export class CartService implements ICartService {
  async getCartStatus(email: string): Promise<CartStatusDTO> {
    if (!email) throw new Error("Email is required");
    const normalizedEmail = email.trim().toLowerCase();
    const cart = await cartRepository.getCartByUserEmail(normalizedEmail);
    return { Enabled: cart ? cart.Enabled : false };
  }

  async getActiveCartByEmail(email: string): Promise<CartDTO | null> {
    if (!email) throw new Error("Email is required");
    const normalizedEmail = email.trim().toLowerCase();
    const cart = await cartRepository.findOne({
      where: { UserEmail: normalizedEmail, Enabled: true },
    });
    return cart ? CartMapper.toDTO(cart) : null;
  }

  async getCartById(id: number): Promise<CartDTO | null> {
    const cart = await cartRepository.getCartWithDetails(id);
    return cart ? CartMapper.toDTO(cart) : null;
  }

  async createCart(userEmail: string, enabled = true, transaction?: Transaction): Promise<CartDTO> {
    const normalizedEmail = userEmail.trim().toLowerCase();
    const existingCart = await this.getActiveCartByEmail(normalizedEmail);
    if (existingCart) return existingCart;

    try {
      const cart = await cartRepository.create({ UserEmail: normalizedEmail, TotalPrice: 0, Enabled: enabled }, { transaction });
      return CartMapper.toDTO(cart);
    } catch (error: any) {
      if (error.name === "SequelizeUniqueConstraintError") {
        const retryCart = await this.getActiveCartByEmail(normalizedEmail);
        if (retryCart) return retryCart;
      }
      throw error;
    }
  }

  async updateCartTotalPrice(cartId: number, priceToAdd: number, transaction?: Transaction): Promise<void> {
    const options = transaction ? { transaction } : undefined;
    const cart = await cartRepository.getById(cartId, options);
    if (!cart) throw new Error("Cart not found");
    const currentTotal = Number(cart.TotalPrice);
    const newTotalPrice = currentTotal + Number(priceToAdd);
    await cartRepository.update(cartId, { TotalPrice: parseFloat(newTotalPrice.toFixed(2)) }, options);
  }

  async disableCart(email: string): Promise<number> {
    const normalizedEmail = email.trim().toLowerCase();
    const cart = await cartRepository.getCartByUserEmail(normalizedEmail);
    if (!cart) throw new Error("No cart found for this user");
    if (cart.Enabled) {
      await cartRepository.update(cart.IdCart, { Enabled: false });
    }
    return cart.IdCart;
  }

  async enableCart(email: string): Promise<CartDTO> {
    const normalizedEmail = email.trim().toLowerCase();
    const cart = await cartRepository.findOne({ where: { UserEmail: normalizedEmail, Enabled: false } });
    if (!cart) throw new Error("No disabled cart found for this user");
    const updated = await cartRepository.update(cart.IdCart, { Enabled: true });
    return CartMapper.toDTO(updated);
  }

  async getActiveCartWithDetails(email: string): Promise<CartDTO | null> {
    const normalizedEmail = email.trim().toLowerCase();
    const cart = await cartRepository.findOne({
      where: { UserEmail: normalizedEmail, Enabled: true },
      include: [{ association: "CartDetails", include: [{ association: "Product" }] }],
    });
    return cart ? CartMapper.toDTO(cart) : null;
  }

  async getCartByEmail(email: string): Promise<CartDTO | null> {
    return await this.getActiveCartByEmail(email);
  }

  async create(userEmail: string): Promise<CartDTO> {
    return await this.createCart(userEmail);
  }

  async getAllCarts(): Promise<CartDTO[]> {
    const carts = await cartRepository.getAllCarts();
    return CartMapper.toDTOList(carts);
  }

  async addItemToCart(email: string, item: CartItemAddDTO): Promise<CartDTO> {
    console.log("[addItemToCart] Starting:", { email, item });
    const transaction = await sequelize.transaction();
    try {
      const normalizedEmail = email.trim().toLowerCase();
      console.log("[addItemToCart] Finding cart for:", normalizedEmail);
      let cart = await cartRepository.findOne({
        where: { UserEmail: normalizedEmail, Enabled: true },
        transaction,
      });
      if (!cart) {
        console.log("[addItemToCart] No enabled cart found, checking for disabled cart");
        const disabledCart = await cartRepository.findOne({
          where: { UserEmail: normalizedEmail, Enabled: false },
          transaction,
        });
        if (disabledCart) {
          console.log("[addItemToCart] Enabling existing disabled cart");
          cart = await cartRepository.update(disabledCart.IdCart, { Enabled: true }, transaction);
        } else {
          console.log("[addItemToCart] Creating new cart");
          cart = await cartRepository.create(
            { UserEmail: normalizedEmail, TotalPrice: 0, Enabled: true },
            { transaction }
          );
        }
      }
      console.log("[addItemToCart] Cart found/created:", cart.IdCart);

      console.log("[addItemToCart] Getting product:", item.ProductId);
      const product = await productService.getById(item.ProductId);
      if (!product) throw new Error("Product not found");
      console.log("[addItemToCart] Product found:", product.Id);

      console.log("[addItemToCart] Checking existing detail");
      const existingDetail = await cartDetailService.getCartDetailByCartAndProduct(cart.IdCart, item.ProductId);
      if (existingDetail) {
        console.log("[addItemToCart] Updating existing detail");
        const newAmount = existingDetail.Amount + item.Amount;
        await cartDetailService.updateCartDetail(
          { IdCartDetail: existingDetail.IdCartDetail, Amount: newAmount },
          transaction
        );
      } else {
        console.log("[addItemToCart] Adding new detail");
        await cartDetailService.addCartDetail(
          { CartId: cart.IdCart, ProductId: item.ProductId, Amount: item.Amount, Price: product.UnitPrice },
          transaction
        );
      }

      console.log("[addItemToCart] Updating cart total");
      await this.updateCartTotalPrice(cart.IdCart, product.UnitPrice * item.Amount, transaction);
      console.log("[addItemToCart] Committing transaction");
      await transaction.commit();

      // Check low stock after cart addition
      this.checkLowStock(product.Id, product.Name, product.MinStock).catch((err) =>
        console.error("[addItemToCart] Low stock check failed:", err)
      );

      console.log("[addItemToCart] Getting updated cart");
      const updatedCart = await this.getCartById(cart.IdCart);
      if (!updatedCart) throw new Error("Failed to get updated cart");
      console.log("[addItemToCart] Success");
      return updatedCart;
    } catch (error) {
      console.error("[addItemToCart] Error:", error);
      await transaction.rollback();
      throw error;
    }
  }

  async updateItemInCart(email: string, item: CartItemUpdateDTO): Promise<CartDTO> {
    const normalizedEmail = email.trim().toLowerCase();
    const cart = await cartRepository.getCartByUserEmail(normalizedEmail);
    if (!cart) throw new Error("No active cart found");

    const detail = await cartDetailService.getCartDetailByCartAndProduct(cart.IdCart, item.ProductId);
    if (!detail) throw new Error("Product not found in cart");

    const product = await productService.getById(item.ProductId);
    if (!product) throw new Error("Product not found");

    const priceDiff = product.UnitPrice * (item.Amount - detail.Amount);

    await cartDetailService.updateCartDetail({ IdCartDetail: detail.IdCartDetail, Amount: item.Amount });
    await this.updateCartTotalPrice(cart.IdCart, priceDiff);

    const updatedCart = await this.getCartById(cart.IdCart);
    if (!updatedCart) throw new Error("Failed to get updated cart");
    return updatedCart;
  }

  async removeItemFromCart(email: string, productId: string, amount = 1): Promise<CartDTO | null> {
    const normalizedEmail = email.trim().toLowerCase();
    const cart = await cartRepository.getCartByUserEmail(normalizedEmail);
    if (!cart) return null;

    const detail = await cartDetailService.getCartDetailByCartAndProduct(cart.IdCart, productId);
    if (!detail) return null;

    const product = await productService.getById(productId);
    if (!product) return null;

    if (detail.Amount <= amount) {
      await cartDetailService.removeCartDetail({ IdCartDetail: detail.IdCartDetail });
    } else {
      await cartDetailService.updateCartDetail({ IdCartDetail: detail.IdCartDetail, Amount: detail.Amount - amount });
    }

    await this.updateCartTotalPrice(cart.IdCart, -(product.UnitPrice * amount));

    const updatedCart = await this.getCartById(cart.IdCart);
    if (!updatedCart) throw new Error("Failed to get updated cart");
    return updatedCart;
  }

  private async checkLowStock(productId: string, productName: string, minStock: number): Promise<void> {
    const result = await sequelize.query(
      `SELECT COALESCE(SUM(st."Quantity"), 0)
        - COALESCE((SELECT SUM(cd."Amount") FROM "CartDetails" cd
                     JOIN "Carts" c ON cd."CartId" = c."IdCart"
                     WHERE cd."ProductId" = :productId AND c."Enabled" = true), 0)
       as stock FROM "Stocks" st WHERE st."ProductId" = :productId`,
      { replacements: { productId }, type: QueryTypes.SELECT }
    );
    const availableStock = Number((result[0] as any).stock);

    if (availableStock <= minStock) {
      const subject = `Low Stock Alert: ${productName}`;
      const body = `
        <div style="font-family:Arial,sans-serif;color:#333;max-width:600px;margin:0 auto;border:1px solid #eee;padding:20px;border-radius:10px;">
          <h2 style="color:#dc3545;">Low Stock Alert</h2>
          <p>The product <strong>${productName}</strong> (ID: ${productId}) has <strong>${availableStock}</strong> units available, which is at or below the minimum of <strong>${minStock}</strong>.</p>
          <p>Please restock as soon as possible.</p>
          <hr style="border:0;border-top:1px solid #eee;margin:20px 0;" />
          <p style="font-size:0.8em;color:#999;text-align:center;">This is an automated message from TotalChain E-Commerce.</p>
        </div>`;
      await emailService.sendEmailAsync(emailConfig.AdminEmail, subject, body, "LowStock");
    }
  }

  async clearCart(email: string): Promise<CartDTO | null> {
    const normalizedEmail = email.trim().toLowerCase();
    const cart = await cartRepository.getCartByUserEmail(normalizedEmail);
    if (!cart) return null;

    await cartDetailService.removeAllDetailsFromCart(cart.IdCart);
    await cartRepository.update(cart.IdCart, { TotalPrice: 0 });

    const updatedCart = await this.getCartById(cart.IdCart);
    return updatedCart || null;
  }
}

export default new CartService();
