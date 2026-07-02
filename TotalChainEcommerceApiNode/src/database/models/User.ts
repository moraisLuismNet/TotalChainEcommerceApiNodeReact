import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IUserAttributes {
  Email: string;
  Name: string;
  Password: string;
  Role: string;
  Salt: string;
  Address?: string | null;
  PhoneNumber?: string | null;
  CartId: number | null;
  Cart?: any;
  Orders?: any[];
}

export type UserCreationAttributes = Optional<IUserAttributes, "CartId" | "Address" | "PhoneNumber">;

export class User
  extends Model<IUserAttributes, UserCreationAttributes>
  implements IUserAttributes
{
  public Email!: string;
  public Name!: string;
  public Password!: string;
  public Role!: string;
  public Salt!: string;
  public Address!: string | null;
  public PhoneNumber!: string | null;
  public CartId!: number | null;
  public readonly Cart?: any;
  public readonly Orders?: any[];
}

User.init(
  {
    Email: {
      type: DataTypes.STRING(100),
      primaryKey: true,
      validate: { isEmail: true },
    },
    Name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    Password: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    Role: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "User",
    },
    Salt: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    Address: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    PhoneNumber: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    CartId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "Carts", key: "IdCart" },
    },
  },
  {
    sequelize,
    tableName: "Users",
    timestamps: false,
  }
);

export const UserModel = User;

export function setupUserAssociations() {
  const { Cart } = require("./Cart");
  const { Order } = require("./Order");
  User.hasOne(Cart, {
    foreignKey: "UserEmail",
    as: "Cart",
    onDelete: "CASCADE",
  });
  User.hasMany(Order, {
    foreignKey: "UserEmail",
    as: "Orders",
    onDelete: "NO ACTION",
  });
}

export default User;
