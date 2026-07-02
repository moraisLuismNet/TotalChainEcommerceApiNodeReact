import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("Orders", {
    IdOrder: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    OrderDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    PaymentMethod: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "Credit Card" },
    Total: { type: DataTypes.DECIMAL(18, 2), allowNull: false, defaultValue: 0 },
    UserEmail: { type: DataTypes.STRING(100), allowNull: false, references: { model: "Users", key: "Email" } },
    CartId: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Carts", key: "IdCart" } },
    Status: { type: DataTypes.STRING(50), allowNull: true, defaultValue: "pending" },
    CreatedAt: { type: DataTypes.DATE, allowNull: false },
    UpdatedAt: { type: DataTypes.DATE, allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("Orders");
}
