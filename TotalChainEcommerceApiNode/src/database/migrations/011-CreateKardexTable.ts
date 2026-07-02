import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("Kardexes", {
    Id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    ProductId: { type: DataTypes.STRING(50), allowNull: false, references: { model: "Products", key: "Id" } },
    Date: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    MovementType: { type: DataTypes.STRING(50), allowNull: false },
    Quantity: { type: DataTypes.INTEGER, allowNull: false },
    StockBefore: { type: DataTypes.INTEGER, allowNull: false },
    StockAfter: { type: DataTypes.INTEGER, allowNull: false },
    CreatedAt: { type: DataTypes.DATE, allowNull: false },
    UpdatedAt: { type: DataTypes.DATE, allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("Kardexes");
}
