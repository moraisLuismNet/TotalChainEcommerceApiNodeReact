import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IStockAttributes {
  Id: string;
  ProductId: string;
  Quantity: number;
  Warehouse: string;
  CreatedBy: string;
  UpdatedBy?: string | null;
  Product?: any;
}

export interface IStockCreationAttributes
  extends Optional<IStockAttributes, "Id" | "UpdatedBy"> {}

export class Stock
  extends Model<IStockAttributes, IStockCreationAttributes>
  implements IStockAttributes
{
  public Id!: string;
  public ProductId!: string;
  public Quantity!: number;
  public Warehouse!: string;
  public CreatedBy!: string;
  public UpdatedBy!: string | null;
  public readonly Product?: any;
}

Stock.init(
  {
    Id: {
      type: DataTypes.STRING(50),
      primaryKey: true,
    },
    ProductId: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: { model: "Products", key: "Id" },
    },
    Quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    Warehouse: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    CreatedBy: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    UpdatedBy: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "Stocks",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const StockModel = Stock;

export function setupStockAssociations() {
  const { Product } = require("./Product");
  Stock.belongsTo(Product, {
    foreignKey: "ProductId",
    as: "Product",
  });
}

export default Stock;
