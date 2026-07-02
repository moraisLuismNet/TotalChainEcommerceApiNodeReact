import { IBaseRepository } from "./IBaseRepository";
import { Cart } from "../../models/Cart";

export interface ICartRepository extends IBaseRepository<Cart> {
  getCartByUserEmail(email: string, onlyEnabled?: boolean): Promise<Cart | null>;
  getCartWithDetails(cartId: number): Promise<Cart | null>;
  getAllCarts(): Promise<Cart[]>;
  getDisabledCarts(): Promise<Cart[]>;
}
