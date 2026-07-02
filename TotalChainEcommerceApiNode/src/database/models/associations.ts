import { Order } from "./Order";
import { OrderDetail } from "./OrderDetail";
import Cart from "./Cart";
import CartDetail from "./CartDetail";

export function setupAssociations() {
  OrderDetail.belongsTo(Order, {
    foreignKey: "OrderId",
    as: "Order",
  });

  CartDetail.belongsTo(Cart, {
    foreignKey: "CartId",
    as: "Cart",
  });

  const { Product } = require("./Product");
  CartDetail.belongsTo(Product, {
    foreignKey: "ProductId",
    as: "Product",
  });

  OrderDetail.belongsTo(Product, {
    foreignKey: "ProductId",
    as: "Product",
  });
}
