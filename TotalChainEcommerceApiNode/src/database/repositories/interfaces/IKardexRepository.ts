import { IBaseRepository } from "./IBaseRepository";
import { Kardex } from "../../models/Kardex";

export interface IKardexRepository extends IBaseRepository<Kardex> {
  getAll(): Promise<Kardex[]>;
  getByProductId(productId: string): Promise<Kardex[]>;
  getByDateRange(startDate: Date, endDate: Date): Promise<Kardex[]>;
}
