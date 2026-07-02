import { BaseRepository } from "./BaseRepository";
import { Kardex } from "../models/Kardex";
import { IKardexRepository } from "./interfaces/IKardexRepository";
import { Op, QueryTypes } from "sequelize";

export class KardexRepository
  extends BaseRepository<Kardex>
  implements IKardexRepository
{
  constructor() {
    super(Kardex);
  }

  async getAll(): Promise<Kardex[]> {
    return await this.model.sequelize!.query(
      `SELECT k.*, p."Name" as "ProductName", p."Code" as "ProductCode"
       FROM "Kardexes" k
       LEFT JOIN "Products" p ON k."ProductId" = p."Id"
       ORDER BY k."Date" DESC`,
      { type: QueryTypes.SELECT }
    );
  }

  async getByProductId(productId: string): Promise<Kardex[]> {
    return await this.model.sequelize!.query(
      `SELECT k.*, p."Name" as "ProductName", p."Code" as "ProductCode"
       FROM "Kardexes" k
       LEFT JOIN "Products" p ON k."ProductId" = p."Id"
       WHERE k."ProductId" = :productId
       ORDER BY k."Date" DESC`,
      { replacements: { productId }, type: QueryTypes.SELECT }
    );
  }

  async getByDateRange(startDate: Date, endDate: Date): Promise<Kardex[]> {
    return await this.findAll({
      where: {
        Date: { [Op.between]: [startDate, endDate] },
      },
      order: [["Date", "DESC"]],
    });
  }
}

export default new KardexRepository();
