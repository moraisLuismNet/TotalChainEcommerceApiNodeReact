import subCategoryRepository from "../database/repositories/SubCategoryRepository";
import { SubCategoryDTO, SubCategoryInsertDTO, SubCategoryUpdateDTO, SubCategoryMapper } from "../core/dtos/SubCategoryDTO";
import { ISubCategoryService } from "./interfaces/ISubCategoryService";
import auditLogService from "./auditLogService";

export class SubCategoryService implements ISubCategoryService {
  async getAll(categoryId?: string): Promise<SubCategoryDTO[]> {
    if (categoryId) {
      return this.getByCategoryId(categoryId);
    }
    const results = await subCategoryRepository.findAll();
    return SubCategoryMapper.toDTOList(results);
  }

  async getById(id: string): Promise<SubCategoryDTO | null> {
    const results = await subCategoryRepository.findAll({
      where: { Id: id },
      include: [{ association: "Category" }],
    });
    return results.length > 0 ? SubCategoryMapper.toDTO(results[0]) : null;
  }

  async getByCategoryId(categoryId: string): Promise<SubCategoryDTO[]> {
    const results = await subCategoryRepository.getByCategoryId(categoryId);
    return SubCategoryMapper.toDTOList(results);
  }

  async searchByName(text: string): Promise<SubCategoryDTO[]> {
    const results = await subCategoryRepository.searchByName(text);
    return SubCategoryMapper.toDTOList(results);
  }

  async getSortedByName(ascending: boolean): Promise<SubCategoryDTO[]> {
    const results = await subCategoryRepository.getSortedByName(ascending);
    return SubCategoryMapper.toDTOList(results);
  }

  async create(data: SubCategoryInsertDTO, changedBy = "system"): Promise<SubCategoryDTO> {
    const catExists = await subCategoryRepository.categoryExists(data.CategoryId);
    if (!catExists) throw new Error(`Category with ID ${data.CategoryId} does not exist`);

    const id = await subCategoryRepository.generateNextId();
    const created = await subCategoryRepository.create({
      Id: id,
      Name: data.Name,
      Description: data.Description || null,
      CategoryId: data.CategoryId,
      IsActive: true,
    });
    const full = await this.getById(created.Id);
    if (!full) throw new Error("Failed to retrieve created subcategory");
    await auditLogService.add("SubCategory", created.Id, "Added", null, JSON.stringify(full), changedBy);
    return full;
  }

  async update(id: string, data: SubCategoryUpdateDTO, changedBy = "system"): Promise<SubCategoryDTO | null> {
    const oldEntity = await this.getById(id);
    await subCategoryRepository.update(id, {
      Name: data.Name,
      Description: data.Description || null,
      CategoryId: data.CategoryId,
      IsActive: data.IsActive,
    });
    const updatedDto = await this.getById(id);
    if (oldEntity) {
      await auditLogService.add("SubCategory", id, "Modified", JSON.stringify(oldEntity), JSON.stringify(updatedDto), changedBy);
    }
    return updatedDto;
  }

  async delete(id: string, changedBy = "system"): Promise<boolean> {
    const oldEntity = await this.getById(id);
    const result = await subCategoryRepository.delete(id);
    if (oldEntity) {
      await auditLogService.add("SubCategory", id, "Deleted", JSON.stringify(oldEntity), null, changedBy);
    }
    return result;
  }
}

export default new SubCategoryService();
