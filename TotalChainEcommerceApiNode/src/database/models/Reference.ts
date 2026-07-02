import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IReferenceAttributes {
  Id: string;
  Name: string;
  Description?: string | null;
  SubCategoryId: string;
  IsActive: boolean;
  SubCategory?: any;
  Products?: any[];
  ProductCount?: number;
}

export interface IReferenceCreationAttributes
  extends Optional<IReferenceAttributes, "Id" | "IsActive" | "Description"> {}

export class Reference
  extends Model<IReferenceAttributes, IReferenceCreationAttributes>
  implements IReferenceAttributes
{
  public Id!: string;
  public Name!: string;
  public Description!: string | null;
  public SubCategoryId!: string;
  public IsActive!: boolean;
  public readonly SubCategory?: any;
  public readonly Products?: any[];
}

Reference.init(
  {
    Id: {
      type: DataTypes.STRING(50),
      primaryKey: true,
    },
    Name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    Description: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    SubCategoryId: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: { model: "SubCategories", key: "Id" },
    },
    IsActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "References",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const ReferenceModel = Reference;

export function setupReferenceAssociations() {
  const { SubCategory } = require("./SubCategory");
  const { Product } = require("./Product");
  Reference.belongsTo(SubCategory, {
    foreignKey: "SubCategoryId",
    as: "SubCategory",
  });
  Reference.hasMany(Product, {
    foreignKey: "ReferenceId",
    as: "Products",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
}

export default Reference;
