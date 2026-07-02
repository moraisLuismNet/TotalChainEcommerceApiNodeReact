import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("AuditLogs", {
    Id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    EntityName: { type: DataTypes.STRING(100), allowNull: false },
    EntityId: { type: DataTypes.STRING(100), allowNull: false },
    Action: { type: DataTypes.STRING(50), allowNull: false },
    OldValues: { type: DataTypes.TEXT, allowNull: true },
    NewValues: { type: DataTypes.TEXT, allowNull: true },
    ChangedBy: { type: DataTypes.STRING(100), allowNull: false },
    ChangedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("AuditLogs");
}
