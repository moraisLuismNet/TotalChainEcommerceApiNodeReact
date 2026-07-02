import { SubCategoryDTO, SubCategoryInsertDTO, SubCategoryUpdateDTO } from "../../core/dtos/SubCategoryDTO";

export interface ISubCategoryService {
  getAll(categoryId?: string): Promise<SubCategoryDTO[]>;
  getById(id: string): Promise<SubCategoryDTO | null>;
  getByCategoryId(categoryId: string): Promise<SubCategoryDTO[]>;
  searchByName(text: string): Promise<SubCategoryDTO[]>;
  getSortedByName(ascending: boolean): Promise<SubCategoryDTO[]>;
  create(data: SubCategoryInsertDTO): Promise<SubCategoryDTO>;
  update(id: string, data: SubCategoryUpdateDTO): Promise<SubCategoryDTO | null>;
  delete(id: string): Promise<boolean>;
}
