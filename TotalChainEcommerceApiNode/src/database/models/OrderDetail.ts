import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IOrderDetailAttributes {
  IdOrderDetail: number;
  OrderId: number;
  ProductId: string;
  Amount: number;
  Price: number;
  Order?: any;
  Product?: any;
}

export interface IOrderDetailCreationAttributes
  extends Optional<IOrderDetailAttributes, "IdOrderDetail"> {}

export class OrderDetail
  extends Model<IOrderDetailAttributes, IOrderDetailCreationAttributes>
  implements IOrderDetailAttributes
{
  public IdOrderDetail!: number;
  public OrderId!: number;
  public ProductId!: string;
  public Amount!: number;
  public Price!: number;
  public readonly Order?: any;
  public readonly Product?: any;

  get Total(): number {
    return this.Amount * Number(this.Price);
  }
}

OrderDetail.init(
  {
    IdOrderDetail: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    OrderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Orders", key: "IdOrder" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    ProductId: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: { model: "Products", key: "Id" },
      onDelete: "RESTRICT",
      onUpdate: "CASCADE",
    },
    Amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 },
    },
    Price: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      validate: { min: 0.01 },
    },
  },
  {
    sequelize,
    tableName: "OrderDetails",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const OrderDetailModel = OrderDetail;

export default OrderDetail;
