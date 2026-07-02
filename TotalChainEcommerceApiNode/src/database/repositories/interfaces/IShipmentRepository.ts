import { Shipment } from "../../models/Shipment";

export interface IShipmentRepository {
  getById(id: number): Promise<Shipment | null>;
  getByOrderId(orderId: number): Promise<Shipment | null>;
  getByTrackingNumber(trackingNumber: string): Promise<Shipment | null>;
  getByUserEmail(email: string): Promise<Shipment[]>;
  getAll(): Promise<Shipment[]>;
  getByStatus(status: string): Promise<Shipment[]>;
  add(shipment: Partial<Shipment>): Promise<Shipment>;
  update(shipment: Partial<Shipment>): Promise<void>;
  save(): Promise<void>;
}
