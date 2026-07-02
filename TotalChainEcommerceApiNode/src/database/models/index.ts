import { sequelize } from "../../core/config/database";

import { setupCategoryAssociations } from "./Category";
import { setupSubCategoryAssociations } from "./SubCategory";
import { setupReferenceAssociations } from "./Reference";
import { setupProductAssociations } from "./Product";
import { setupStockAssociations } from "./Stock";
import { setupCartAssociations } from "./Cart";
import { setupOrderAssociations } from "./Order";
import { setupKardexAssociations } from "./Kardex";
import { setupUserAssociations } from "./User";
import { setupAssociations as setupTransactionalAssociations } from "./associations";

import Category from "./Category";
import SubCategory from "./SubCategory";
import Reference from "./Reference";
import Product from "./Product";
import Stock from "./Stock";
import Cart from "./Cart";
import CartDetail from "./CartDetail";
import Order from "./Order";
import OrderDetail from "./OrderDetail";
import Kardex from "./Kardex";
import Shipment from "./Shipment";
import User from "./User";
import AuditLog from "./AuditLog";
import EmailQueue from "./EmailQueue";
import NotificationQueue from "./NotificationQueue";

export {
  Category,
  SubCategory,
  Reference,
  Product,
  Stock,
  Cart,
  CartDetail,
  Order,
  OrderDetail,
  Kardex,
  Shipment,
  User,
  AuditLog,
  EmailQueue,
  NotificationQueue,
};

export { sequelize };

export function setupAssociations() {
  setupCategoryAssociations();
  setupSubCategoryAssociations();
  setupReferenceAssociations();
  setupProductAssociations();
  setupStockAssociations();
  setupCartAssociations();
  setupOrderAssociations();
  setupKardexAssociations();
  setupUserAssociations();
  setupTransactionalAssociations();
}
