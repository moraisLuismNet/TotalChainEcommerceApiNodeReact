import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IOrderAttributes {
  IdOrder: number;
  OrderDate: Date;
  PaymentMethod: string;
  Total: number;
  UserEmail: string;
  CartId: number;
  Status?: string | null;
  User?: any;
  Cart?: any;
  OrderDetails?: any[];
}

export interface IOrderCreationAttributes
  extends Optional<IOrderAttributes, "IdOrder" | "OrderDate" | "PaymentMethod" | "Total" | "Status"> {}

export class Order
  extends Model<IOrderAttributes, IOrderCreationAttributes>
  implements IOrderAttributes
{
  public IdOrder!: number;
  public OrderDate!: Date;
  public PaymentMethod!: string;
  public Total!: number;
  public UserEmail!: string;
  public CartId!: number;
  public Status!: string | null;
  public readonly User?: any;
  public readonly Cart?: any;
  public readonly OrderDetails?: any[];
}

Order.init(
  {
    IdOrder: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    OrderDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    PaymentMethod: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "Credit Card",
    },
    Total: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      defaultValue: 0,
    },
    UserEmail: {
      type: DataTypes.STRING(100),
      allowNull: false,
      references: { model: "Users", key: "Email" },
    },
    CartId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Carts", key: "IdCart" },
    },
    Status: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: "pending",
    },
  },
  {
    sequelize,
    tableName: "Orders",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const OrderModel = Order;

export function setupOrderAssociations() {
  const { OrderDetail } = require("./OrderDetail");
  Order.hasMany(OrderDetail, {
    foreignKey: "OrderId",
    as: "OrderDetails",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
}

export default Order;
