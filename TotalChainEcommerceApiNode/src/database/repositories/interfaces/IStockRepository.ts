import { IBaseRepository } from "./IBaseRepository";
import { Stock } from "../../models/Stock";

export interface IStockRepository extends IBaseRepository<Stock> {
  getAll(): Promise<Stock[]>;
  getByProductId(productId: string): Promise<Stock[]>;
}
