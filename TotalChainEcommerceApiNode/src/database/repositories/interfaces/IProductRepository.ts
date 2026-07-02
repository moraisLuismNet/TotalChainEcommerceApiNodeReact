import { IBaseRepository } from "./IBaseRepository";
import { Product } from "../../models/Product";
import { ProductDTO } from "../../../core/dtos/ProductDTO";

export interface IProductRepository extends IBaseRepository<Product> {
  getAllProducts(): Promise<any[]>;
  getByIdAsync(id: string): Promise<Product | null>;
  getByReferenceId(referenceId: string): Promise<Product[]>;
  searchByName(text: string): Promise<Product[]>;
  searchByCode(code: string): Promise<Product[]>;
  getSortedByName(ascending: boolean): Promise<Product[]>;
  exists(id: string): Promise<boolean>;
  referenceExists(referenceId: string): Promise<boolean>;
  generateNextId(): Promise<string>;
  generateNextStockId(): Promise<string>;
}
