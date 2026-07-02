import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface ICartDetailAttributes {
  IdCartDetail: number;
  CartId: number;
  ProductId: string;
  Amount: number;
  Price: number;
  Cart?: any;
  Product?: any;
}

export interface ICartDetailCreationAttributes
  extends Optional<ICartDetailAttributes, "IdCartDetail"> {}

export class CartDetail
  extends Model<ICartDetailAttributes, ICartDetailCreationAttributes>
  implements ICartDetailAttributes
{
  public IdCartDetail!: number;
  public CartId!: number;
  public ProductId!: string;
  public Amount!: number;
  public Price!: number;
  public readonly Cart?: any;
  public readonly Product?: any;

  get Total(): number {
    return this.Amount * Number(this.Price);
  }
}

CartDetail.init(
  {
    IdCartDetail: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    CartId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Carts", key: "IdCart" },
    },
    ProductId: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: { model: "Products", key: "Id" },
    },
    Amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    Price: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "CartDetails",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const CartDetailModel = CartDetail;

export default CartDetail;
