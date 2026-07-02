import { IBaseRepository } from "./IBaseRepository";
import { Order } from "../../models/Order";

export interface IOrderRepository extends IBaseRepository<Order> {
  getOrdersByUserEmail(email: string): Promise<Order[]>;
  getOrderWithDetails(orderId: number): Promise<Order | null>;
  getOrders(): Promise<Order[]>;
  getOrderByCartId(cartId: number): Promise<Order | null>;
}
