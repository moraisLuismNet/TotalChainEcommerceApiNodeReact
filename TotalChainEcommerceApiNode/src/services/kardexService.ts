import { sequelize } from "../core/config/database";
import { QueryTypes } from "sequelize";
import kardexRepository from "../database/repositories/KardexRepository";
import productRepository from "../database/repositories/ProductRepository";
import stockRepository from "../database/repositories/StockRepository";
import { KardexDTO, KardexMapper } from "../core/dtos/KardexDTO";
import { IKardexService } from "./interfaces/IKardexService";

export class KardexService implements IKardexService {
  async getAll(): Promise<KardexDTO[]> {
    const results = await kardexRepository.getAll();
    return KardexMapper.toDTOList(results);
  }

  async getById(id: number): Promise<KardexDTO | null> {
    const result = await kardexRepository.findOne({
      where: { Id: id },
      include: [{ association: "Product" }],
    });
    return result ? KardexMapper.toDTO(result) : null;
  }

  async getByProductId(productId: string): Promise<KardexDTO[]> {
    const results = await kardexRepository.getByProductId(productId);
    return KardexMapper.toDTOList(results);
  }

  async getByDateRange(startDate: Date, endDate: Date): Promise<KardexDTO[]> {
    const results = await kardexRepository.getByDateRange(startDate, endDate);
    return KardexMapper.toDTOList(results);
  }

  async registerEntry(productId: string, quantity: number): Promise<KardexDTO> {
    const product = await productRepository.getById(productId);
    if (!product) throw new Error("Product not found");

    const currentStock = await this.getCurrentStock(productId);
    const stockAfter = currentStock + quantity;

    const created = await kardexRepository.create({
      ProductId: productId,
      Date: new Date(),
      MovementType: "Purchase",
      Quantity: quantity,
      StockBefore: currentStock,
      StockAfter: stockAfter,
    });

    const newStockId = await productRepository.generateNextStockId();
    await stockRepository.create({
      Id: newStockId,
      ProductId: productId,
      Quantity: quantity,
      Warehouse: "Main",
      CreatedBy: "kardex"
    });

    const full = await this.getById(created.Id);
    if (!full) throw new Error("Failed to retrieve created kardex entry");
    return full;
  }

  async registerExit(productId: string, quantity: number): Promise<KardexDTO> {
    const product = await productRepository.getById(productId);
    if (!product) throw new Error("Product not found");

    const currentStock = await this.getCurrentStock(productId);
    if (currentStock < quantity) throw new Error("Insufficient stock");

    const stockAfter = currentStock - quantity;

    const created = await kardexRepository.create({
      ProductId: productId,
      Date: new Date(),
      MovementType: "Sale",
      Quantity: quantity,
      StockBefore: currentStock,
      StockAfter: stockAfter,
    });

    const newStockId = await productRepository.generateNextStockId();
    await stockRepository.create({
      Id: newStockId,
      ProductId: productId,
      Quantity: -quantity,
      Warehouse: "Main",
      CreatedBy: "kardex"
    });

    const full = await this.getById(created.Id);
    if (!full) throw new Error("Failed to retrieve created kardex entry");
    return full;
  }

  private async getCurrentStock(productId: string): Promise<number> {
    const result = await sequelize.query(
      `SELECT COALESCE(SUM(st."Quantity"), 0)
        - COALESCE((SELECT SUM(cd."Amount") FROM "CartDetails" cd
                     JOIN "Carts" c ON cd."CartId" = c."IdCart"
                     WHERE cd."ProductId" = :productId AND c."Enabled" = true), 0)
       as stock FROM "Stocks" st WHERE st."ProductId" = :productId`,
      { replacements: { productId }, type: QueryTypes.SELECT }
    );
    return Number((result[0] as any).stock);
  }
}

export default new KardexService();
