import { ShipmentDTO } from "../../core/dtos/ShipmentDTO";

export interface IShipmentService {
  createShipment(orderId: number, userEmail: string, destAddress: string): Promise<ShipmentDTO>;
  getByOrderId(orderId: number): Promise<ShipmentDTO | null>;
  getByTrackingNumber(trackingNumber: string): Promise<ShipmentDTO | null>;
  getByUserEmail(email: string): Promise<ShipmentDTO[]>;
  getAll(): Promise<ShipmentDTO[]>;
}
