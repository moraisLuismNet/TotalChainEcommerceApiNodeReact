import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface ICartAttributes {
  IdCart: number;
  UserEmail: string;
  TotalPrice: number;
  Enabled: boolean;
  User?: any;
  CartDetails?: any[];
}

export interface ICartCreationAttributes
  extends Optional<ICartAttributes, "IdCart" | "TotalPrice" | "Enabled"> {}

export class Cart
  extends Model<ICartAttributes, ICartCreationAttributes>
  implements ICartAttributes
{
  public IdCart!: number;
  public UserEmail!: string;
  public TotalPrice!: number;
  public Enabled!: boolean;
  public readonly User?: any;
  public readonly CartDetails?: any[];
}

Cart.init(
  {
    IdCart: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    UserEmail: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      references: { model: "Users", key: "Email" },
    },
    TotalPrice: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      defaultValue: 0,
    },
    Enabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "Carts",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const CartModel = Cart;

export function setupCartAssociations() {
  const { CartDetail } = require("./CartDetail");
  Cart.hasMany(CartDetail, {
    foreignKey: "CartId",
    as: "CartDetails",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
}

export default Cart;
