import { CartDTO, CartItemAddDTO, CartItemUpdateDTO } from "../../core/dtos/CartDTO";
import { Transaction } from "sequelize";

export interface CartStatusDTO {
  Enabled: boolean;
}

export interface ICartService {
  getCartStatus(email: string): Promise<CartStatusDTO>;
  getActiveCartByEmail(email: string): Promise<CartDTO | null>;
  getCartById(id: number): Promise<CartDTO | null>;
  createCart(userEmail: string, enabled?: boolean, transaction?: Transaction): Promise<CartDTO>;
  updateCartTotalPrice(cartId: number, priceToAdd: number, transaction?: Transaction): Promise<void>;
  disableCart(email: string): Promise<number>;
  enableCart(email: string): Promise<CartDTO>;
  getActiveCartWithDetails(email: string): Promise<CartDTO | null>;
  getCartByEmail(email: string): Promise<CartDTO | null>;
  create(userEmail: string): Promise<CartDTO>;
  getAllCarts(): Promise<CartDTO[]>;
  addItemToCart(email: string, item: CartItemAddDTO): Promise<CartDTO>;
  updateItemInCart(email: string, item: CartItemUpdateDTO): Promise<CartDTO>;
  removeItemFromCart(email: string, productId: string, amount?: number): Promise<CartDTO | null>;
  clearCart(email: string): Promise<CartDTO | null>;
}
