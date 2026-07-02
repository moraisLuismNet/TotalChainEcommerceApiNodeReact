import { BaseRepository } from "./BaseRepository";
import { SubCategory } from "../models/SubCategory";
import { ISubCategoryRepository } from "./interfaces/ISubCategoryRepository";
import { QueryTypes } from "sequelize";

export class SubCategoryRepository
  extends BaseRepository<SubCategory>
  implements ISubCategoryRepository
{
  constructor() {
    super(SubCategory);
  }

  async getByCategoryId(categoryId: string): Promise<SubCategory[]> {
    return await this.model.sequelize!.query(
      `SELECT s.*, c."Name" as "CategoryName",
       (SELECT COUNT(*) FROM "References" r WHERE r."SubCategoryId" = s."Id") as "ReferenceCount"
       FROM "SubCategories" s
       LEFT JOIN "Categories" c ON s."CategoryId" = c."Id"
       WHERE s."CategoryId" = :categoryId
       ORDER BY s."Name"`,
      { replacements: { categoryId }, type: QueryTypes.SELECT }
    );
  }

  async searchByName(text: string): Promise<SubCategory[]> {
    return await this.model.sequelize!.query(
      `SELECT s.*, c."Name" as "CategoryName" FROM "SubCategories" s
       LEFT JOIN "Categories" c ON s."CategoryId" = c."Id"
       WHERE s."Name" ILIKE :text`,
      { replacements: { text: `%${text}%` }, type: QueryTypes.SELECT }
    );
  }

  async getSortedByName(ascending: boolean): Promise<SubCategory[]> {
    return await this.model.findAll({ order: [["Name", ascending ? "ASC" : "DESC"]] });
  }

  async categoryExists(categoryId: string): Promise<boolean> {
    const result = await this.model.sequelize!.query(
      `SELECT COUNT(*) as count FROM "Categories" WHERE "Id" = :id`,
      { replacements: { id: categoryId }, type: QueryTypes.SELECT }
    );
    return (result[0] as any).count > 0;
  }

  async generateNextId(): Promise<string> {
    const result = await this.model.sequelize!.query(
      `SELECT "Id" FROM "SubCategories" ORDER BY LENGTH("Id") DESC, "Id" DESC LIMIT 1`,
      { type: QueryTypes.SELECT }
    );
    const lastId = (result[0] as any)?.Id || "sub0";
    const num = parseInt(lastId.replace("sub", "")) + 1;
    return `sub${num}`;
  }
}

export default new SubCategoryRepository();
