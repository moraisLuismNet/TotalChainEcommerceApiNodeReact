import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("Categories", {
    Id: { type: DataTypes.STRING(50), primaryKey: true },
    Name: { type: DataTypes.STRING(200), allowNull: false },
    Description: { type: DataTypes.STRING(500), allowNull: true },
    IsActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    CreatedAt: { type: DataTypes.DATE, allowNull: false },
    UpdatedAt: { type: DataTypes.DATE, allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("Categories");
}
