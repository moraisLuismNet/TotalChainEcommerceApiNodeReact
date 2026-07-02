import shipmentRepository from "../database/repositories/ShipmentRepository";
import orderRepository from "../database/repositories/OrderRepository";
import auditLogService from "./auditLogService";
import { ShipmentDTO, ShipmentMapper } from "../core/dtos/ShipmentDTO";
import { IShipmentService } from "./interfaces/IShipmentService";

async function geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const resp = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`,
      { headers: { "User-Agent": "TotalChainEcommerce/1.0" } }
    );
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data?.[0]?.lat || !data?.[0]?.lon) return null;
    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
  } catch {
    return null;
  }
}

export class ShipmentService implements IShipmentService {
  private readonly originAddress = "Alcala de Henares, Madrid, Spain";
  private readonly originLat = 40.4817;
  private readonly originLng = -3.3644;

  async createShipment(orderId: number, userEmail: string, destAddress: string, changedBy = "system"): Promise<ShipmentDTO> {
    const order = await orderRepository.getOrderWithDetails(orderId);
    if (!order) throw new Error("Order not found");

    const trackingNumber = `TCE-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${String(Math.floor(Math.random() * 999999)).padStart(6, "0")}`;

    const coords = await geocodeAddress(destAddress);

    const created = await shipmentRepository.add({
      OrderId: orderId,
      TrackingNumber: trackingNumber,
      Status: "OutForDelivery",
      CreatedAt: new Date(),
      OriginAddress: this.originAddress,
      DestinationAddress: destAddress,
      OriginLatitude: this.originLat,
      OriginLongitude: this.originLng,
      DestinationLatitude: coords?.lat ?? 39.4699,
      DestinationLongitude: coords?.lng ?? -0.3763,
      UserEmail: userEmail,
    });

    const shipment = ShipmentMapper.toDTO(this.simulateShipment(created));
    await auditLogService.add("Shipment", String(shipment.Id), "Added", null, JSON.stringify(shipment), changedBy);
    return shipment;
  }

  private simulateShipment(shipment: any): any {
    if (!shipment) return shipment;
    const s = shipment.toJSON ? shipment.toJSON() : { ...shipment };

    const createdAt = s.CreatedAt ? new Date(s.CreatedAt) : new Date();
    const elapsedMs = Date.now() - createdAt.getTime();

    if (elapsedMs < 60000) {
      s.Status = "OutForDelivery";
      s.currentLatitude = s.OriginLatitude;
      s.currentLongitude = s.OriginLongitude;
      s.OutForDeliveryAt = createdAt;
      s.InTransitAt = null;
      s.DeliveredAt = null;
    } else if (elapsedMs < 120000) {
      s.Status = "InTransit";
      s.OutForDeliveryAt = createdAt;
      s.InTransitAt = new Date(createdAt.getTime() + 60000);
      s.DeliveredAt = null;
      
      const ratio = (elapsedMs - 60000) / 60000;
      s.currentLatitude = s.OriginLatitude + (s.DestinationLatitude - s.OriginLatitude) * ratio;
      s.currentLongitude = s.OriginLongitude + (s.DestinationLongitude - s.OriginLongitude) * ratio;
    } else {
      s.Status = "Delivered";
      s.OutForDeliveryAt = createdAt;
      s.InTransitAt = new Date(createdAt.getTime() + 60000);
      s.DeliveredAt = new Date(createdAt.getTime() + 120000);
      s.currentLatitude = s.DestinationLatitude;
      s.currentLongitude = s.DestinationLongitude;
    }

    return s;
  }

  async getByOrderId(orderId: number): Promise<ShipmentDTO | null> {
    const result = await shipmentRepository.getByOrderId(orderId);
    return result ? ShipmentMapper.toDTO(this.simulateShipment(result)) : null;
  }

  async getByTrackingNumber(trackingNumber: string): Promise<ShipmentDTO | null> {
    const result = await shipmentRepository.getByTrackingNumber(trackingNumber);
    return result ? ShipmentMapper.toDTO(this.simulateShipment(result)) : null;
  }

  async getByUserEmail(email: string): Promise<ShipmentDTO[]> {
    const results = await shipmentRepository.getByUserEmail(email);
    return ShipmentMapper.toDTOList(results.map(r => this.simulateShipment(r)));
  }

  async getAll(): Promise<ShipmentDTO[]> {
    const results = await shipmentRepository.getAll();
    return ShipmentMapper.toDTOList(results.map(r => this.simulateShipment(r)));
  }
}

export default new ShipmentService();
