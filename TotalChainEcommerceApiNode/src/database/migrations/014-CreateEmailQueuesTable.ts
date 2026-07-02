import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("EmailQueues", {
    IdEmailQueue: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    ToEmail: { type: DataTypes.STRING(255), allowNull: false },
    Subject: { type: DataTypes.STRING(255), allowNull: false },
    Body: { type: DataTypes.TEXT, allowNull: false },
    EmailType: { type: DataTypes.STRING(50), allowNull: false },
    ScheduledSendTime: { type: DataTypes.DATE, allowNull: false },
    SentAt: { type: DataTypes.DATE, allowNull: true },
    ErrorMessage: { type: DataTypes.STRING(1000), allowNull: true, defaultValue: "" },
    CreatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    OrderId: { type: DataTypes.INTEGER, allowNull: true }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("EmailQueues");
}
