import { DataTypes, QueryInterface, Sequelize } from "sequelize";

export async function up(queryInterface: QueryInterface, sequelize: Sequelize) {
  await queryInterface.sequelize.query("CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";");

  await queryInterface.createTable("Users", {
    Email: { type: DataTypes.STRING(100), primaryKey: true },
    Name: { type: DataTypes.STRING(200), allowNull: false },
    Password: { type: DataTypes.STRING(500), allowNull: false },
    Role: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "User" },
    Salt: { type: DataTypes.STRING(500), allowNull: false },
    Address: { type: DataTypes.STRING(500), allowNull: true },
    PhoneNumber: { type: DataTypes.STRING(50), allowNull: true },
    CartId: { type: DataTypes.INTEGER, allowNull: true }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("Users");
}
