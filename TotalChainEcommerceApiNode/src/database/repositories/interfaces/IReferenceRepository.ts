import { IBaseRepository } from "./IBaseRepository";
import { Reference } from "../../models/Reference";

export interface IReferenceRepository extends IBaseRepository<Reference> {
  getBySubCategoryId(subCategoryId: string): Promise<Reference[]>;
  searchByName(text: string): Promise<Reference[]>;
  getSortedByName(ascending: boolean): Promise<Reference[]>;
  exists(id: string): Promise<boolean>;
  subCategoryExists(subCategoryId: string): Promise<boolean>;
  generateNextId(): Promise<string>;
}
