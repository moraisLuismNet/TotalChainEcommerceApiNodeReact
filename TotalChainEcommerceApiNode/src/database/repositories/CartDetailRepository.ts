import { BaseRepository } from "./BaseRepository";
import { CartDetail } from "../models/CartDetail";
import { ICartDetailRepository } from "./interfaces/ICartDetailRepository";
import { QueryTypes } from "sequelize";

export class CartDetailRepository
  extends BaseRepository<CartDetail>
  implements ICartDetailRepository
{
  constructor() {
    super(CartDetail);
  }

  async getCartDetailsByCartId(cartId: number): Promise<CartDetail[]> {
    return await this.findAll({
      where: { CartId: cartId },
      include: [{ association: "Product" }],
    });
  }

  async getCartDetailByCartAndProduct(cartId: number, productId: string): Promise<CartDetail | null> {
    return await this.findOne({ where: { CartId: cartId, ProductId: productId } });
  }

  async deleteCartDetailsByCartId(cartId: number): Promise<number> {
    return await this.model.destroy({ where: { CartId: cartId } as any });
  }
}

export default new CartDetailRepository();
