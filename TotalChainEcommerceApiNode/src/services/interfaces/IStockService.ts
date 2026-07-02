import { StockDTO } from "../../core/dtos/StockDTO";

export interface IStockService {
  getAll(): Promise<StockDTO[]>;
  getByProductId(productId: string): Promise<StockDTO[]>;
  create(data: Partial<StockDTO>): Promise<StockDTO>;
  update(id: string, data: Partial<StockDTO>): Promise<StockDTO>;
  delete(id: string): Promise<boolean>;
}
