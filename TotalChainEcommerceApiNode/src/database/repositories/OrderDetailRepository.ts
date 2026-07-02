import { BaseRepository } from "./BaseRepository";
import { OrderDetail } from "../models/OrderDetail";
import { IOrderDetailRepository } from "./interfaces/IOrderDetailRepository";

export class OrderDetailRepository
  extends BaseRepository<OrderDetail>
  implements IOrderDetailRepository
{
  constructor() {
    super(OrderDetail);
  }

  async findByOrderId(orderId: number): Promise<OrderDetail[]> {
    return await this.findAll({
      where: { OrderId: orderId },
      include: [{ association: "Product" }],
    });
  }
}

export default new OrderDetailRepository();
