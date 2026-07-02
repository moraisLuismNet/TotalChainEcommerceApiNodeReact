import { DataTypes, QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("Carts", {
    IdCart: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    UserEmail: { type: DataTypes.STRING(100), allowNull: false, unique: true, references: { model: "Users", key: "Email" } },
    TotalPrice: { type: DataTypes.DECIMAL(18, 2), allowNull: false, defaultValue: 0 },
    Enabled: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    CreatedAt: { type: DataTypes.DATE, allowNull: false },
    UpdatedAt: { type: DataTypes.DATE, allowNull: false }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("Carts");
}
