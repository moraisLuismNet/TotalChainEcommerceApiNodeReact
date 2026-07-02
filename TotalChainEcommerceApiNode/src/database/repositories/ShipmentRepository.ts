import { Shipment } from "../models/Shipment";
import { IShipmentRepository } from "./interfaces/IShipmentRepository";
import { QueryTypes } from "sequelize";

export class ShipmentRepository implements IShipmentRepository {
  async getById(id: number): Promise<Shipment | null> {
    const result = await Shipment.sequelize!.query(
      `SELECT * FROM "Shipments" WHERE "Id" = :id`,
      { replacements: { id }, type: QueryTypes.SELECT }
    );
    return (result[0] as Shipment) || null;
  }

  async getByOrderId(orderId: number): Promise<Shipment | null> {
    const result = await Shipment.sequelize!.query(
      `SELECT * FROM "Shipments" WHERE "OrderId" = :orderId`,
      { replacements: { orderId }, type: QueryTypes.SELECT }
    );
    return (result[0] as Shipment) || null;
  }

  async getByTrackingNumber(trackingNumber: string): Promise<Shipment | null> {
    const result = await Shipment.sequelize!.query(
      `SELECT * FROM "Shipments" WHERE "TrackingNumber" = :trackingNumber`,
      { replacements: { trackingNumber }, type: QueryTypes.SELECT }
    );
    return (result[0] as Shipment) || null;
  }

  async getByUserEmail(email: string): Promise<Shipment[]> {
    return await Shipment.sequelize!.query(
      `SELECT * FROM "Shipments" WHERE "UserEmail" = :email ORDER BY "CreatedAt" DESC`,
      { replacements: { email }, type: QueryTypes.SELECT }
    );
  }

  async getAll(): Promise<Shipment[]> {
    return await Shipment.sequelize!.query(
      `SELECT * FROM "Shipments" ORDER BY "CreatedAt" DESC`,
      { type: QueryTypes.SELECT }
    );
  }

  async getByStatus(status: string): Promise<Shipment[]> {
    return await Shipment.sequelize!.query(
      `SELECT * FROM "Shipments" WHERE "Status" = :status`,
      { replacements: { status }, type: QueryTypes.SELECT }
    );
  }

  async add(shipment: Partial<Shipment>): Promise<Shipment> {
    const created = await Shipment.create(shipment as any);
    return created;
  }

  async update(shipment: Partial<Shipment>): Promise<void> {
    const id = shipment.Id;
    if (!id) throw new Error("Shipment Id is required for update");
    await Shipment.update(shipment, { where: { Id: id } });
  }

  async save(): Promise<void> {
    // No-op in Sequelize - changes are auto-persisted
  }
}

export default new ShipmentRepository();
