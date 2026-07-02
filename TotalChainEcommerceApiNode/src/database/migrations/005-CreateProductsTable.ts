import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("Products", {
    Id: { type: DataTypes.STRING(50), primaryKey: true },
    Code: { type: DataTypes.STRING(100), allowNull: false },
    Name: { type: DataTypes.STRING(200), allowNull: false },
    Description: { type: DataTypes.STRING(500), allowNull: true },
    ImageProduct: { type: DataTypes.STRING(500), allowNull: true },
    ReferenceId: { type: DataTypes.STRING(50), allowNull: false, references: { model: "References", key: "Id" } },
    UnitPrice: { type: DataTypes.DECIMAL(18, 2), allowNull: false },
    CostPrice: { type: DataTypes.DECIMAL(18, 2), allowNull: false },
    MinStock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 5 },
    IsActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    CreatedAt: { type: DataTypes.DATE, allowNull: false },
    UpdatedAt: { type: DataTypes.DATE, allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("Products");
}
