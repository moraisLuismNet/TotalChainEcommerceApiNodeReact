import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("Stocks", {
    Id: { type: DataTypes.STRING(50), primaryKey: true },
    ProductId: { type: DataTypes.STRING(50), allowNull: false, references: { model: "Products", key: "Id" } },
    Quantity: { type: DataTypes.INTEGER, allowNull: false },
    Warehouse: { type: DataTypes.STRING(200), allowNull: false },
    CreatedBy: { type: DataTypes.STRING(100), allowNull: false },
    UpdatedBy: { type: DataTypes.STRING(100), allowNull: true },
    CreatedAt: { type: DataTypes.DATE, allowNull: false },
    UpdatedAt: { type: DataTypes.DATE, allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("Stocks");
}
