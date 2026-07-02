import { ProductDTO, ProductInsertDTO, ProductUpdateDTO } from "../../core/dtos/ProductDTO";
import { Product } from "../../database/models/Product";

export interface IProductService {
  getAll(): Promise<ProductDTO[]>;
  getById(id: string): Promise<ProductDTO | null>;
  getByReferenceId(referenceId: string): Promise<ProductDTO[]>;
  searchByName(text: string): Promise<ProductDTO[]>;
  searchByCode(code: string): Promise<ProductDTO[]>;
  getSortedByName(ascending: boolean): Promise<ProductDTO[]>;
  create(data: ProductInsertDTO): Promise<ProductDTO>;
  update(id: string, data: ProductUpdateDTO): Promise<ProductDTO | null>;
  delete(id: string): Promise<boolean>;
  updateStock(id: string, amount: number): Promise<{ newStock: number; product?: ProductDTO }>;
}
