import { CategoryDTO, CategoryInsertDTO, CategoryUpdateDTO } from "../../core/dtos/CategoryDTO";

export interface ICategoryService {
  getAll(): Promise<CategoryDTO[]>;
  getById(id: string): Promise<CategoryDTO | null>;
  searchByName(text: string): Promise<CategoryDTO[]>;
  getSortedByName(ascending: boolean): Promise<CategoryDTO[]>;
  create(data: CategoryInsertDTO): Promise<CategoryDTO>;
  update(id: string, data: CategoryUpdateDTO): Promise<CategoryDTO | null>;
  delete(id: string): Promise<boolean>;
}
