import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("OrderDetails", {
    IdOrderDetail: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    OrderId: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Orders", key: "IdOrder" } },
    ProductId: { type: DataTypes.STRING(50), allowNull: false, references: { model: "Products", key: "Id" } },
    Amount: { type: DataTypes.INTEGER, allowNull: false },
    Price: { type: DataTypes.DECIMAL(18, 2), allowNull: false },
    CreatedAt: { type: DataTypes.DATE, allowNull: false },
    UpdatedAt: { type: DataTypes.DATE, allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("OrderDetails");
}
