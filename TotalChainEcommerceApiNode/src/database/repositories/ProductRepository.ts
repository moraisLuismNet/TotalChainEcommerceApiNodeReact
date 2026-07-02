import { BaseRepository } from "./BaseRepository";
import { Product } from "../models/Product";
import { IProductRepository } from "./interfaces/IProductRepository";
import { QueryTypes } from "sequelize";

export class ProductRepository
  extends BaseRepository<Product>
  implements IProductRepository
{
  constructor() {
    super(Product);
  }

  async getAllProducts(): Promise<any[]> {
    return await this.model.sequelize!.query(
      `SELECT p.*, r."Name" as "ReferenceName", s."Name" as "SubCategoryName", c."Name" as "CategoryName",
       GREATEST(0, COALESCE((SELECT SUM(st."Quantity") FROM "Stocks" st WHERE st."ProductId" = p."Id"), 0) - COALESCE((SELECT SUM(cd."Amount") FROM "CartDetails" cd JOIN "Carts" c ON cd."CartId" = c."IdCart" WHERE cd."ProductId" = p."Id" AND c."Enabled" = true), 0)) as "TotalStock"
       FROM "Products" p
       LEFT JOIN "References" r ON p."ReferenceId" = r."Id"
       LEFT JOIN "SubCategories" s ON r."SubCategoryId" = s."Id"
       LEFT JOIN "Categories" c ON s."CategoryId" = c."Id"
       ORDER BY p."Name"`,
      { type: QueryTypes.SELECT }
    );
  }

  async getByIdAsync(id: string): Promise<Product | null> {
    try {
      const results = await this.model.sequelize!.query(
        `SELECT p.*, r."Name" as "ReferenceName", s."Name" as "SubCategoryName", c."Name" as "CategoryName",
         GREATEST(0, COALESCE((SELECT SUM(st."Quantity") FROM "Stocks" st WHERE st."ProductId" = p."Id"), 0) - COALESCE((SELECT SUM(cd."Amount") FROM "CartDetails" cd JOIN "Carts" c ON cd."CartId" = c."IdCart" WHERE cd."ProductId" = p."Id" AND c."Enabled" = true), 0)) as "TotalStock"
         FROM "Products" p
         LEFT JOIN "References" r ON p."ReferenceId" = r."Id"
         LEFT JOIN "SubCategories" s ON r."SubCategoryId" = s."Id"
         LEFT JOIN "Categories" c ON s."CategoryId" = c."Id"
         WHERE p."Id" = :id`,
        { replacements: { id }, type: QueryTypes.SELECT }
      );
      return (results[0] as Product) || null;
    } catch (error) {
      console.error("[ProductRepository.getByIdAsync] Error:", error);
      // Fallback to simple query if complex query fails
      try {
        const product = await this.model.findOne({ where: { Id: id } });
        return product;
      } catch (fallbackError) {
        console.error("[ProductRepository.getByIdAsync] Fallback error:", fallbackError);
        return null;
      }
    }
  }

  async getByReferenceId(referenceId: string): Promise<Product[]> {
    return await this.model.sequelize!.query(
      `SELECT p.*, r."Name" as "ReferenceName",
       GREATEST(0, COALESCE((SELECT SUM(st."Quantity") FROM "Stocks" st WHERE st."ProductId" = p."Id"), 0) - COALESCE((SELECT SUM(cd."Amount") FROM "CartDetails" cd JOIN "Carts" c ON cd."CartId" = c."IdCart" WHERE cd."ProductId" = p."Id" AND c."Enabled" = true), 0)) as "TotalStock"
       FROM "Products" p
       LEFT JOIN "References" r ON p."ReferenceId" = r."Id"
       WHERE p."ReferenceId" = :referenceId
       ORDER BY p."Name"`,
      { replacements: { referenceId }, type: QueryTypes.SELECT }
    );
  }

  async searchByName(text: string): Promise<Product[]> {
    return await this.model.sequelize!.query(
      `SELECT p.*, r."Name" as "ReferenceName",
       GREATEST(0, COALESCE((SELECT SUM(st."Quantity") FROM "Stocks" st WHERE st."ProductId" = p."Id"), 0) - COALESCE((SELECT SUM(cd."Amount") FROM "CartDetails" cd JOIN "Carts" c ON cd."CartId" = c."IdCart" WHERE cd."ProductId" = p."Id" AND c."Enabled" = true), 0)) as "TotalStock"
       FROM "Products" p
       LEFT JOIN "References" r ON p."ReferenceId" = r."Id"
       WHERE p."Name" ILIKE :text`,
      { replacements: { text: `%${text}%` }, type: QueryTypes.SELECT }
    );
  }

  async searchByCode(code: string): Promise<Product[]> {
    return await this.model.sequelize!.query(
      `SELECT p.*, r."Name" as "ReferenceName",
       GREATEST(0, COALESCE((SELECT SUM(st."Quantity") FROM "Stocks" st WHERE st."ProductId" = p."Id"), 0) - COALESCE((SELECT SUM(cd."Amount") FROM "CartDetails" cd JOIN "Carts" c ON cd."CartId" = c."IdCart" WHERE cd."ProductId" = p."Id" AND c."Enabled" = true), 0)) as "TotalStock"
       FROM "Products" p
       LEFT JOIN "References" r ON p."ReferenceId" = r."Id"
       WHERE p."Code" ILIKE :code`,
      { replacements: { code: `%${code}%` }, type: QueryTypes.SELECT }
    );
  }

  async getSortedByName(ascending: boolean): Promise<Product[]> {
    return await this.model.sequelize!.query(
      `SELECT p.*, r."Name" as "ReferenceName",
       GREATEST(0, COALESCE((SELECT SUM(st."Quantity") FROM "Stocks" st WHERE st."ProductId" = p."Id"), 0) - COALESCE((SELECT SUM(cd."Amount") FROM "CartDetails" cd JOIN "Carts" c ON cd."CartId" = c."IdCart" WHERE cd."ProductId" = p."Id" AND c."Enabled" = true), 0)) as "TotalStock"
       FROM "Products" p
       LEFT JOIN "References" r ON p."ReferenceId" = r."Id"
       ORDER BY p."Name" ${ascending ? "ASC" : "DESC"}`,
      { type: QueryTypes.SELECT }
    );
  }

  async referenceExists(referenceId: string): Promise<boolean> {
    const result = await this.model.sequelize!.query(
      `SELECT COUNT(*) as count FROM "References" WHERE "Id" = :id`,
      { replacements: { id: referenceId }, type: QueryTypes.SELECT }
    );
    return (result[0] as any).count > 0;
  }

  async generateNextId(): Promise<string> {
    const result = await this.model.sequelize!.query(
      `SELECT "Id" FROM "Products" ORDER BY LENGTH("Id") DESC, "Id" DESC LIMIT 1`,
      { type: QueryTypes.SELECT }
    );
    const lastId = (result[0] as any)?.Id || "prod0";
    const num = parseInt(lastId.replace("prod", "")) + 1;
    return `prod${num}`;
  }

  async generateNextStockId(): Promise<string> {
    const result = await this.model.sequelize!.query(
      `SELECT "Id" FROM "Stocks" ORDER BY LENGTH("Id") DESC, "Id" DESC LIMIT 1`,
      { type: QueryTypes.SELECT }
    );
    const lastId = (result[0] as any)?.Id || "stk0";
    const num = parseInt(lastId.replace("stk", "")) + 1;
    return `stk${num}`;
  }
}

export default new ProductRepository();
