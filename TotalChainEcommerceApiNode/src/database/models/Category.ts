import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface ICategoryAttributes {
  Id: string;
  Name: string;
  Description?: string | null;
  IsActive: boolean;
  SubCategories?: any[];
  SubCategoryCount?: number;
}

export interface ICategoryCreationAttributes
  extends Optional<ICategoryAttributes, "Id" | "IsActive" | "Description"> {}

export class Category
  extends Model<ICategoryAttributes, ICategoryCreationAttributes>
  implements ICategoryAttributes
{
  public Id!: string;
  public Name!: string;
  public Description!: string | null;
  public IsActive!: boolean;
  public readonly SubCategories?: any[];
}

Category.init(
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
    IsActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "Categories",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export const CategoryModel = Category;

export function setupCategoryAssociations() {
  const { SubCategory } = require("./SubCategory");
  Category.hasMany(SubCategory, {
    foreignKey: "CategoryId",
    as: "SubCategories",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
}

export default Category;
