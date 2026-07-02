import { OrderDTO, OrderCreateDTO } from "../../core/dtos/OrderDTO";

export interface IOrderService {
  getAll(): Promise<OrderDTO[]>;
  getById(id: number): Promise<OrderDTO | null>;
  getByUserEmail(email: string): Promise<OrderDTO[]>;
  create(orderData: any): Promise<OrderDTO>;
  delete(id: number): Promise<boolean>;
  cancelOrder(orderId: number, userEmail: string): Promise<any>;
  clearCartAfterPayment(orderId: number): Promise<void>;
  createOrderFromCart(email: string, paymentMethod?: string): Promise<OrderDTO>;
}
