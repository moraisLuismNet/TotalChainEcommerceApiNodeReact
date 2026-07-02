import { CartDetail } from "../../database/models/CartDetail";

export interface ICartDetailService {
  getCartDetailsByCartId(cartId: number): Promise<CartDetail[]>;
  getCartDetailByCartAndProduct(cartId: number, productId: string): Promise<CartDetail | null>;
  addCartDetail(cartDetail: any, transaction?: any): Promise<CartDetail>;
  updateCartDetail(cartDetail: { IdCartDetail: number; Amount: number }, transaction?: any): Promise<void>;
  removeCartDetail(cartDetail: { IdCartDetail: number }): Promise<void>;
  removeAllDetailsFromCart(cartId: number, transaction?: any): Promise<void>;
}
