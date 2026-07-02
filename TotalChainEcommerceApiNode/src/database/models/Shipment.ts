import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IShipmentAttributes {
  Id: number;
  OrderId: number;
  TrackingNumber: string;
  Status: string;
  CreatedAt: Date;
  OutForDeliveryAt?: Date | null;
  InTransitAt?: Date | null;
  DeliveredAt?: Date | null;
  OriginAddress: string;
  DestinationAddress: string;
  OriginLatitude: number;
  OriginLongitude: number;
  DestinationLatitude: number;
  DestinationLongitude: number;
  UserEmail: string;
  Order?: any;
}

export interface IShipmentCreationAttributes
  extends Optional<IShipmentAttributes, "Id" | "CreatedAt" | "OutForDeliveryAt" | "InTransitAt" | "DeliveredAt"> {}

export class Shipment
  extends Model<IShipmentAttributes, IShipmentCreationAttributes>
  implements IShipmentAttributes
{
  public Id!: number;
  public OrderId!: number;
  public TrackingNumber!: string;
  public Status!: string;
  public CreatedAt!: Date;
  public OutForDeliveryAt!: Date | null;
  public InTransitAt!: Date | null;
  public DeliveredAt!: Date | null;
  public OriginAddress!: string;
  public DestinationAddress!: string;
  public OriginLatitude!: number;
  public OriginLongitude!: number;
  public DestinationLatitude!: number;
  public DestinationLongitude!: number;
  public UserEmail!: string;
  public readonly Order?: any;
}

Shipment.init(
  {
    Id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    OrderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Orders", key: "IdOrder" },
    },
    TrackingNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    Status: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    CreatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    OutForDeliveryAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    InTransitAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    DeliveredAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    OriginAddress: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    DestinationAddress: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    OriginLatitude: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    OriginLongitude: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    DestinationLatitude: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    DestinationLongitude: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    UserEmail: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Shipments",
    timestamps: true,
    createdAt: false,
    updatedAt: false,
  }
);

export const ShipmentModel = Shipment;

export default Shipment;
