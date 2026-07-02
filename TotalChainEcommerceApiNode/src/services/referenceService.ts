import referenceRepository from "../database/repositories/ReferenceRepository";
import { ReferenceDTO, ReferenceInsertDTO, ReferenceUpdateDTO, ReferenceMapper } from "../core/dtos/ReferenceDTO";
import { IReferenceService } from "./interfaces/IReferenceService";
import auditLogService from "./auditLogService";

export class ReferenceService implements IReferenceService {
  async getAll(): Promise<ReferenceDTO[]> {
    const results = await referenceRepository.findAll({
      include: [
        { association: "SubCategory", include: [{ association: "Category" }] },
        { association: "Products" },
      ],
    });
    return ReferenceMapper.toDTOList(results);
  }

  async getById(id: string): Promise<ReferenceDTO | null> {
    const result = await referenceRepository.findOne({
      where: { Id: id },
      include: [{ association: "SubCategory", include: [{ association: "Category" }] }],
    });
    return result ? ReferenceMapper.toDTO(result) : null;
  }

  async getBySubCategoryId(subCategoryId: string): Promise<ReferenceDTO[]> {
    const results = await referenceRepository.getBySubCategoryId(subCategoryId);
    return ReferenceMapper.toDTOList(results);
  }

  async searchByName(text: string): Promise<ReferenceDTO[]> {
    const results = await referenceRepository.searchByName(text);
    return ReferenceMapper.toDTOList(results);
  }

  async getSortedByName(ascending: boolean): Promise<ReferenceDTO[]> {
    const results = await referenceRepository.getSortedByName(ascending);
    return ReferenceMapper.toDTOList(results);
  }

  async create(data: ReferenceInsertDTO, changedBy = "system"): Promise<ReferenceDTO> {
    const subExists = await referenceRepository.subCategoryExists(data.SubCategoryId);
    if (!subExists) throw new Error(`SubCategory with ID ${data.SubCategoryId} does not exist`);

    const id = await referenceRepository.generateNextId();
    const created = await referenceRepository.create({
      Id: id,
      Name: data.Name,
      Description: data.Description || null,
      SubCategoryId: data.SubCategoryId,
      IsActive: true,
    });
    const full = await this.getById(created.Id);
    if (!full) throw new Error("Failed to retrieve created reference");
    await auditLogService.add("Reference", created.Id, "Added", null, JSON.stringify(full), changedBy);
    return full;
  }

  async update(id: string, data: ReferenceUpdateDTO, changedBy = "system"): Promise<ReferenceDTO | null> {
    const oldEntity = await this.getById(id);
    await referenceRepository.update(id, {
      Name: data.Name,
      Description: data.Description || null,
      SubCategoryId: data.SubCategoryId,
      IsActive: data.IsActive,
    });
    const updatedDto = await this.getById(id);
    if (oldEntity) {
      await auditLogService.add("Reference", id, "Modified", JSON.stringify(oldEntity), JSON.stringify(updatedDto), changedBy);
    }
    return updatedDto;
  }

  async delete(id: string, changedBy = "system"): Promise<boolean> {
    const oldEntity = await this.getById(id);
    const result = await referenceRepository.delete(id);
    if (oldEntity) {
      await auditLogService.add("Reference", id, "Deleted", JSON.stringify(oldEntity), null, changedBy);
    }
    return result;
  }
}

export default new ReferenceService();
