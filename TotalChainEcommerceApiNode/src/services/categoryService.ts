import categoryRepository from "../database/repositories/CategoryRepository";
import { CategoryDTO, CategoryInsertDTO, CategoryUpdateDTO, CategoryMapper } from "../core/dtos/CategoryDTO";
import { ICategoryService } from "./interfaces/ICategoryService";
import auditLogService from "./auditLogService";

export class CategoryService implements ICategoryService {
  async getAll(): Promise<CategoryDTO[]> {
    const results = await categoryRepository.getAll();
    return CategoryMapper.toDTOList(results);
  }

  async getById(id: string): Promise<CategoryDTO | null> {
    const result = await categoryRepository.getByIdAsync(id);
    return result ? CategoryMapper.toDTO(result) : null;
  }

  async searchByName(text: string): Promise<CategoryDTO[]> {
    const results = await categoryRepository.searchByName(text);
    return CategoryMapper.toDTOList(results);
  }

  async getSortedByName(ascending: boolean): Promise<CategoryDTO[]> {
    const results = await categoryRepository.getSortedByName(ascending);
    return CategoryMapper.toDTOList(results);
  }

  async create(data: CategoryInsertDTO, changedBy = "system"): Promise<CategoryDTO> {
    const id = await categoryRepository.generateNextId();
    const created = await categoryRepository.create({
      Id: id,
      Name: data.Name,
      Description: data.Description || null,
      IsActive: true,
    });
    const full = await this.getById(created.Id);
    if (!full) throw new Error("Failed to retrieve created category");
    await auditLogService.add("Category", full.Id, "Added", null, JSON.stringify(full), changedBy);
    return full;
  }

  async update(id: string, data: CategoryUpdateDTO, changedBy = "system"): Promise<CategoryDTO | null> {
    const oldEntity = await this.getById(id);
    await categoryRepository.update(id, {
      Name: data.Name,
      Description: data.Description || null,
      IsActive: data.IsActive,
    });
    const updatedDto = await this.getById(id);
    if (oldEntity && updatedDto) {
      await auditLogService.add("Category", id, "Modified", JSON.stringify(oldEntity), JSON.stringify(updatedDto), changedBy);
    }
    return updatedDto;
  }

  async delete(id: string, changedBy = "system"): Promise<boolean> {
    const oldEntity = await this.getById(id);
    const result = await categoryRepository.delete(id);
    if (oldEntity) {
      await auditLogService.add("Category", id, "Deleted", JSON.stringify(oldEntity), null, changedBy);
    }
    return result;
  }
}

export default new CategoryService();
