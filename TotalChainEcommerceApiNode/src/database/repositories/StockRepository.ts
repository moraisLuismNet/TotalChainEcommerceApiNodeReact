import { BaseRepository } from "./BaseRepository";
import { Stock } from "../models/Stock";
import { IStockRepository } from "./interfaces/IStockRepository";
import { QueryTypes } from "sequelize";

export class StockRepository
  extends BaseRepository<Stock>
  implements IStockRepository
{
  constructor() {
    super(Stock);
  }

  async getAll(): Promise<Stock[]> {
    return await this.model.sequelize!.query(
      `SELECT s.*, p."Name" as "ProductName", p."Code" as "ProductCode"
       FROM "Stocks" s
       LEFT JOIN "Products" p ON s."ProductId" = p."Id"
       ORDER BY s."CreatedAt" DESC`,
      { type: QueryTypes.SELECT }
    );
  }

  async getByProductId(productId: string): Promise<Stock[]> {
    return await this.model.sequelize!.query(
      `SELECT s.*, p."Name" as "ProductName", p."Code" as "ProductCode"
       FROM "Stocks" s
       LEFT JOIN "Products" p ON s."ProductId" = p."Id"
       WHERE s."ProductId" = :productId`,
      { replacements: { productId }, type: QueryTypes.SELECT }
    );
  }
}

export default new StockRepository();
