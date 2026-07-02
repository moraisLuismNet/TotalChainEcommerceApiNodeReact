export interface ShipmentDTO {
  Id: number;
  OrderId: number;
  TrackingNumber: string;
  Status: string;
  OriginAddress: string;
  DestinationAddress: string;
  OriginLatitude: number;
  OriginLongitude: number;
  DestinationLatitude: number;
  DestinationLongitude: number;
  currentLatitude?: number;
  currentLongitude?: number;
  CreatedAt: Date;
  OutForDeliveryAt?: Date | null;
  InTransitAt?: Date | null;
  DeliveredAt?: Date | null;
  UserEmail: string;
}

export class ShipmentMapper {
  static toDTO(shipment: any): ShipmentDTO {
    return {
      Id: shipment.Id,
      OrderId: shipment.OrderId,
      TrackingNumber: shipment.TrackingNumber,
      Status: shipment.Status,
      OriginAddress: shipment.OriginAddress,
      DestinationAddress: shipment.DestinationAddress,
      OriginLatitude: shipment.OriginLatitude,
      OriginLongitude: shipment.OriginLongitude,
      DestinationLatitude: shipment.DestinationLatitude,
      DestinationLongitude: shipment.DestinationLongitude,
      currentLatitude: shipment.currentLatitude !== undefined ? shipment.currentLatitude : shipment.OriginLatitude,
      currentLongitude: shipment.currentLongitude !== undefined ? shipment.currentLongitude : shipment.OriginLongitude,
      CreatedAt: shipment.CreatedAt,
      OutForDeliveryAt: shipment.OutForDeliveryAt || null,
      InTransitAt: shipment.InTransitAt || null,
      DeliveredAt: shipment.DeliveredAt || null,
      UserEmail: shipment.UserEmail,
    };
  }

  static toDTOList(shipments: any[]): ShipmentDTO[] {
    return shipments.map((s) => this.toDTO(s));
  }
}
