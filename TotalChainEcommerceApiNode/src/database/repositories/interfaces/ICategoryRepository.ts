import { IBaseRepository } from "./IBaseRepository";
import { Category } from "../../models/Category";

export interface ICategoryRepository extends IBaseRepository<Category> {
  getAll(): Promise<Category[]>;
  getByIdAsync(id: string): Promise<Category | null>;
  searchByName(text: string): Promise<Category[]>;
  getSortedByName(ascending: boolean): Promise<Category[]>;
  exists(id: string): Promise<boolean>;
  generateNextId(): Promise<string>;
}
