import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface ISubCategoryAttributes {
  Id: string;
  Name: string;
  Description?: string | null;
  CategoryId: string;
  IsActive: boolean;
  Category?: any;
  References?: any[];
  ReferenceCount?: number;
}

export interface ISubCategoryCreationAttributes
  extends Optional<ISubCategoryAttributes, "Id" | "IsActive" | "Description"> {}

export class SubCategory
  extends Model<ISubCategoryAttributes, ISubCategoryCreationAttributes>
  implements ISubCategoryAttributes
{
  public Id!: string;
  public Name!: string;
  public Description!: string | null;
  public CategoryId!: string;
  public IsActive!: boolean;
  public readonly Category?: any;
  public readonly References?: any[];
}

SubCategory.init(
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
    CategoryId: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: { model: "Categories", key: "Id" },
    },
    IsActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "SubCategories",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const SubCategoryModel = SubCategory;

export function setupSubCategoryAssociations() {
  const { Category } = require("./Category");
  const { Reference } = require("./Reference");
  SubCategory.belongsTo(Category, {
    foreignKey: "CategoryId",
    as: "Category",
  });
  SubCategory.hasMany(Reference, {
    foreignKey: "SubCategoryId",
    as: "References",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
}

export default SubCategory;
