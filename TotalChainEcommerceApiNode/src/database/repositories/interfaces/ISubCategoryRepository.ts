import { IBaseRepository } from "./IBaseRepository";
import { SubCategory } from "../../models/SubCategory";

export interface ISubCategoryRepository extends IBaseRepository<SubCategory> {
  getByCategoryId(categoryId: string): Promise<SubCategory[]>;
  searchByName(text: string): Promise<SubCategory[]>;
  getSortedByName(ascending: boolean): Promise<SubCategory[]>;
  exists(id: string): Promise<boolean>;
  categoryExists(categoryId: string): Promise<boolean>;
  generateNextId(): Promise<string>;
}
