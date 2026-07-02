import { sequelize } from "../../core/config/database";

async function checkDb() {
  try {
    await sequelize.authenticate();
    console.log("Database connected.");

    const [orders] = await sequelize.query('SELECT * FROM "Orders";');
    console.log("--- ORDERS ---");
    console.log(orders);

    const [orderDetails] = await sequelize.query('SELECT * FROM "OrderDetails";');
    console.log("--- ORDER DETAILS ---");
    console.log(orderDetails);

    const [carts] = await sequelize.query('SELECT * FROM "Carts";');
    console.log("--- CARTS ---");
    console.log(carts);

    const [cartDetails] = await sequelize.query('SELECT * FROM "CartDetails";');
    console.log("--- CART DETAILS ---");
    console.log(cartDetails);

    const [shipments] = await sequelize.query('SELECT * FROM "Shipments";');
    console.log("--- SHIPMENTS ---");
    console.log(shipments);

  } catch (error) {
    console.error("Error inspecting database:", error);
  } finally {
    await sequelize.close();
  }
}

checkDb();
