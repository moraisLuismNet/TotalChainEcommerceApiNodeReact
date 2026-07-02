import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IKardexAttributes {
  Id: number;
  ProductId: string;
  Date: Date;
  MovementType: string;
  Quantity: number;
  StockBefore: number;
  StockAfter: number;
  Product?: any;
}

export interface IKardexCreationAttributes
  extends Optional<IKardexAttributes, "Id"> {}

export class Kardex
  extends Model<IKardexAttributes, IKardexCreationAttributes>
  implements IKardexAttributes
{
  public Id!: number;
  public ProductId!: string;
  public Date!: Date;
  public MovementType!: string;
  public Quantity!: number;
  public StockBefore!: number;
  public StockAfter!: number;
  public readonly Product?: any;
}

Kardex.init(
  {
    Id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    ProductId: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: { model: "Products", key: "Id" },
    },
    Date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    MovementType: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    Quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    StockBefore: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    StockAfter: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Kardexes",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const KardexModel = Kardex;

export function setupKardexAssociations() {
  const { Product } = require("./Product");
  Kardex.belongsTo(Product, {
    foreignKey: "ProductId",
    as: "Product",
  });
}

export default Kardex;
