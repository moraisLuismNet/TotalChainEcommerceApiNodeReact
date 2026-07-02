import { BaseRepository } from "./BaseRepository";
import { Cart } from "../models/Cart";
import { ICartRepository } from "./interfaces/ICartRepository";

export class CartRepository
  extends BaseRepository<Cart>
  implements ICartRepository
{
  constructor() {
    super(Cart);
  }

  async getCartByUserEmail(email: string, onlyEnabled: boolean = true): Promise<Cart | null> {
    const where: any = { UserEmail: email };
    if (onlyEnabled) where.Enabled = true;
    return await this.findOne({ where });
  }

  async getCartWithDetails(cartId: number): Promise<Cart | null> {
    return await this.findOne({
      where: { IdCart: cartId },
      include: [{ association: "CartDetails", include: [{ association: "Product" }] }],
    });
  }

  async getAllCarts(): Promise<Cart[]> {
    return await this.findAll({
      order: [["IdCart", "DESC"]],
      include: [{ association: "CartDetails", include: [{ association: "Product" }] }],
    });
  }

  async getDisabledCarts(): Promise<Cart[]> {
    return await this.findAll({ where: { Enabled: false } });
  }
}

export default new CartRepository();
