import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IProductAttributes {
  Id: string;
  Code: string;
  Name: string;
  Description?: string | null;
  ImageProduct?: string | null;
  ReferenceId: string;
  UnitPrice: number;
  CostPrice: number;
  MinStock: number;
  IsActive: boolean;
  Reference?: any;
  Stocks?: any[];
  Kardexes?: any[];
  TotalStock?: number;
}

export interface IProductCreationAttributes
  extends Optional<IProductAttributes, "Id" | "MinStock" | "IsActive" | "Description" | "ImageProduct"> {}

export class Product
  extends Model<IProductAttributes, IProductCreationAttributes>
  implements IProductAttributes
{
  public Id!: string;
  public Code!: string;
  public Name!: string;
  public Description!: string | null;
  public ImageProduct!: string | null;
  public ReferenceId!: string;
  public UnitPrice!: number;
  public CostPrice!: number;
  public MinStock!: number;
  public IsActive!: boolean;
  public readonly Reference?: any;
  public readonly Stocks?: any[];
  public readonly Kardexes?: any[];
}

Product.init(
  {
    Id: {
      type: DataTypes.STRING(50),
      primaryKey: true,
    },
    Code: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    Name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    Description: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    ImageProduct: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    ReferenceId: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: { model: "References", key: "Id" },
    },
    UnitPrice: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    CostPrice: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    MinStock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 5,
    },
    IsActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "Products",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const ProductModel = Product;

export function setupProductAssociations() {
  const { Reference } = require("./Reference");
  const { Stock } = require("./Stock");
  const { Kardex } = require("./Kardex");
  Product.belongsTo(Reference, {
    foreignKey: "ReferenceId",
    as: "Reference",
  });
  Product.hasMany(Stock, {
    foreignKey: "ProductId",
    as: "Stocks",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Product.hasMany(Kardex, {
    foreignKey: "ProductId",
    as: "Kardexes",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
}

export default Product;
