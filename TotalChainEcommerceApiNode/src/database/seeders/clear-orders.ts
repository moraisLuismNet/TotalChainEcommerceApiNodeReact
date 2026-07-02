import { sequelize } from "../../core/config/database";

async function clearOrders() {
  try {
    await sequelize.authenticate();
    console.log("Database connected.");

    // Run TRUNCATE on Orders table with CASCADE to clear all tables referencing Orders,
    // and restart identities to 1.
    await sequelize.query('TRUNCATE TABLE "Orders" RESTART IDENTITY CASCADE;');
    console.log("Orders, OrderDetails, Shipments, and NotificationQueues cleared successfully.");
  } catch (error) {
    console.error("Error clearing orders:", error);
  } finally {
    await sequelize.close();
  }
}

clearOrders();
