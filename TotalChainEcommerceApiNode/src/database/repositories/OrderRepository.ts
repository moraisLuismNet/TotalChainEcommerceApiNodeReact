import { BaseRepository } from "./BaseRepository";
import { Order } from "../models/Order";
import { IOrderRepository } from "./interfaces/IOrderRepository";

export class OrderRepository
  extends BaseRepository<Order>
  implements IOrderRepository
{
  constructor() {
    super(Order);
  }

  async getOrdersByUserEmail(email: string): Promise<Order[]> {
    return await this.findAll({
      where: { UserEmail: email },
      include: [{ association: "OrderDetails", include: [{ association: "Product" }] }],
      order: [["OrderDate", "DESC"]],
    });
  }

  async getOrderWithDetails(orderId: number): Promise<Order | null> {
    return await this.findOne({
      where: { IdOrder: orderId },
      include: [{ association: "OrderDetails", include: [{ association: "Product" }] }],
    });
  }

  async getOrders(): Promise<Order[]> {
    return await this.findAll({
      include: [{ association: "OrderDetails", include: [{ association: "Product" }] }],
      order: [["OrderDate", "DESC"]],
    });
  }

  async getOrderByCartId(cartId: number): Promise<Order | null> {
    return await this.findOne({ where: { CartId: cartId } });
  }
}

export default new OrderRepository();
