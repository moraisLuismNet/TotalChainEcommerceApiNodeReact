import { BaseRepository } from "./BaseRepository";
import { Reference } from "../models/Reference";
import { IReferenceRepository } from "./interfaces/IReferenceRepository";
import { QueryTypes } from "sequelize";

export class ReferenceRepository
  extends BaseRepository<Reference>
  implements IReferenceRepository
{
  constructor() {
    super(Reference);
  }

  async getBySubCategoryId(subCategoryId: string): Promise<Reference[]> {
    return await this.model.sequelize!.query(
      `SELECT r.*, s."Name" as "SubCategoryName", c."Name" as "CategoryName",
       (SELECT COUNT(*) FROM "Products" p WHERE p."ReferenceId" = r."Id") as "ProductCount"
       FROM "References" r
       LEFT JOIN "SubCategories" s ON r."SubCategoryId" = s."Id"
       LEFT JOIN "Categories" c ON s."CategoryId" = c."Id"
       WHERE r."SubCategoryId" = :subCategoryId
       ORDER BY r."Name"`,
      { replacements: { subCategoryId }, type: QueryTypes.SELECT }
    );
  }

  async searchByName(text: string): Promise<Reference[]> {
    return await this.model.sequelize!.query(
      `SELECT r.*, s."Name" as "SubCategoryName", c."Name" as "CategoryName" FROM "References" r
       LEFT JOIN "SubCategories" s ON r."SubCategoryId" = s."Id"
       LEFT JOIN "Categories" c ON s."CategoryId" = c."Id"
       WHERE r."Name" ILIKE :text`,
      { replacements: { text: `%${text}%` }, type: QueryTypes.SELECT }
    );
  }

  async getSortedByName(ascending: boolean): Promise<Reference[]> {
    return await this.model.findAll({ order: [["Name", ascending ? "ASC" : "DESC"]] });
  }

  async subCategoryExists(subCategoryId: string): Promise<boolean> {
    const result = await this.model.sequelize!.query(
      `SELECT COUNT(*) as count FROM "SubCategories" WHERE "Id" = :id`,
      { replacements: { id: subCategoryId }, type: QueryTypes.SELECT }
    );
    return (result[0] as any).count > 0;
  }

  async generateNextId(): Promise<string> {
    const result = await this.model.sequelize!.query(
      `SELECT "Id" FROM "References" ORDER BY LENGTH("Id") DESC, "Id" DESC LIMIT 1`,
      { type: QueryTypes.SELECT }
    );
    const lastId = (result[0] as any)?.Id || "ref0";
    const num = parseInt(lastId.replace("ref", "")) + 1;
    return `ref${num}`;
  }
}

export default new ReferenceRepository();
