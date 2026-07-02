import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("Shipments", {
    Id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    OrderId: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Orders", key: "IdOrder" } },
    TrackingNumber: { type: DataTypes.STRING(50), allowNull: false, unique: true },
    Status: { type: DataTypes.STRING(50), allowNull: false },
    CreatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    OutForDeliveryAt: { type: DataTypes.DATE, allowNull: true },
    InTransitAt: { type: DataTypes.DATE, allowNull: true },
    DeliveredAt: { type: DataTypes.DATE, allowNull: true },
    OriginAddress: { type: DataTypes.STRING(500), allowNull: false },
    DestinationAddress: { type: DataTypes.STRING(500), allowNull: false },
    OriginLatitude: { type: DataTypes.DOUBLE, allowNull: false },
    OriginLongitude: { type: DataTypes.DOUBLE, allowNull: false },
    DestinationLatitude: { type: DataTypes.DOUBLE, allowNull: false },
    DestinationLongitude: { type: DataTypes.DOUBLE, allowNull: false },
    UserEmail: { type: DataTypes.STRING(100), allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("Shipments");
}
