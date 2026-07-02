import cartDetailRepository from "../database/repositories/CartDetailRepository";
import { ICartDetailService } from "./interfaces/ICartDetailService";
import { CartDetail } from "../database/models/CartDetail";

export class CartDetailService implements ICartDetailService {
  async getCartDetailsByCartId(cartId: number): Promise<CartDetail[]> {
    return await cartDetailRepository.getCartDetailsByCartId(cartId);
  }

  async getCartDetailByCartAndProduct(cartId: number, productId: string): Promise<CartDetail | null> {
    return await cartDetailRepository.getCartDetailByCartAndProduct(cartId, productId);
  }

  async addCartDetail(cartDetail: any, transaction?: any): Promise<CartDetail> {
    const options = transaction ? { transaction } : undefined;
    return (await cartDetailRepository.create(cartDetail, options)) as unknown as CartDetail;
  }

  async updateCartDetail(cartDetail: { IdCartDetail: number; Amount: number }, transaction?: any): Promise<void> {
    const options = transaction ? { transaction } : undefined;
    await cartDetailRepository.update(cartDetail.IdCartDetail, { Amount: cartDetail.Amount }, options);
  }

  async removeCartDetail(cartDetail: { IdCartDetail: number }): Promise<void> {
    await cartDetailRepository.delete(cartDetail.IdCartDetail);
  }

  async removeAllDetailsFromCart(cartId: number, transaction?: any): Promise<void> {
    const options = transaction ? { transaction } : undefined;
    await cartDetailRepository.deleteCartDetailsByCartId(cartId);
  }
}

export default new CartDetailService();
