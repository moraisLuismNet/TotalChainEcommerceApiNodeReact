import { IBaseRepository } from "./IBaseRepository";
import { CartDetail } from "../../models/CartDetail";

export interface ICartDetailRepository extends IBaseRepository<CartDetail> {
  getCartDetailsByCartId(cartId: number): Promise<CartDetail[]>;
  getCartDetailByCartAndProduct(cartId: number, productId: string): Promise<CartDetail | null>;
  deleteCartDetailsByCartId(cartId: number): Promise<number>;
}
