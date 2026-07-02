import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("NotificationQueues", {
    NotificationQueueId: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    PhoneNumber: { type: DataTypes.STRING(20), allowNull: false },
    Message: { type: DataTypes.STRING(500), allowNull: false },
    OrderId: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Orders", key: "IdOrder" } },
    Status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "Pending" },
    RetryCount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    ErrorMessage: { type: DataTypes.STRING(500), allowNull: true },
    CreatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    SentAt: { type: DataTypes.DATE, allowNull: true },
    ScheduledAt: { type: DataTypes.DATE, allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("NotificationQueues");
}
