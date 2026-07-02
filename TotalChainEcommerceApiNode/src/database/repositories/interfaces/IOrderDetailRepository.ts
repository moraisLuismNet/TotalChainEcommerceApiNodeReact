import { IBaseRepository } from "./IBaseRepository";
import { OrderDetail } from "../../models/OrderDetail";

export interface IOrderDetailRepository extends IBaseRepository<OrderDetail> {
  findByOrderId(orderId: number): Promise<OrderDetail[]>;
}
