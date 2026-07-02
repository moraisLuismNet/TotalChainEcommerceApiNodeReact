import { BaseRepository } from "./BaseRepository";
import { Category } from "../models/Category";
import { ICategoryRepository } from "./interfaces/ICategoryRepository";
import { QueryTypes } from "sequelize";

export class CategoryRepository
  extends BaseRepository<Category>
  implements ICategoryRepository
{
  constructor() {
    super(Category);
  }

  async getAll(): Promise<Category[]> {
    return await this.model.sequelize!.query(
      `SELECT c.*, (SELECT COUNT(*) FROM "SubCategories" s WHERE s."CategoryId" = c."Id") as "SubCategoryCount"
       FROM "Categories" c ORDER BY c."Name"`,
      { type: QueryTypes.SELECT }
    );
  }

  async getByIdAsync(id: string): Promise<Category | null> {
    const results = await this.model.sequelize!.query(
      `SELECT c.*, (SELECT COUNT(*) FROM "SubCategories" s WHERE s."CategoryId" = c."Id") as "SubCategoryCount"
       FROM "Categories" c WHERE c."Id" = :id`,
      { replacements: { id }, type: QueryTypes.SELECT }
    );
    return (results[0] as Category) || null;
  }

  async searchByName(text: string): Promise<Category[]> {
    return await this.model.sequelize!.query(
      `SELECT * FROM "Categories" WHERE "Name" ILIKE :text`,
      { replacements: { text: `%${text}%` }, type: QueryTypes.SELECT }
    );
  }

  async getSortedByName(ascending: boolean): Promise<Category[]> {
    return await this.model.findAll({ order: [["Name", ascending ? "ASC" : "DESC"]] });
  }

  async generateNextId(): Promise<string> {
    const result = await this.model.sequelize!.query(
      `SELECT "Id" FROM "Categories" ORDER BY LENGTH("Id") DESC, "Id" DESC LIMIT 1`,
      { type: QueryTypes.SELECT }
    );
    const lastId = (result[0] as any)?.Id || "cat0";
    const num = parseInt(lastId.replace("cat", "")) + 1;
    return `cat${num}`;
  }
}

export default new CategoryRepository();
