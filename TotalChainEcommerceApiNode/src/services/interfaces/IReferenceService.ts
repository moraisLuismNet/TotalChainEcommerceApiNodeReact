import { ReferenceDTO, ReferenceInsertDTO, ReferenceUpdateDTO } from "../../core/dtos/ReferenceDTO";

export interface IReferenceService {
  getAll(): Promise<ReferenceDTO[]>;
  getById(id: string): Promise<ReferenceDTO | null>;
  getBySubCategoryId(subCategoryId: string): Promise<ReferenceDTO[]>;
  searchByName(text: string): Promise<ReferenceDTO[]>;
  getSortedByName(ascending: boolean): Promise<ReferenceDTO[]>;
  create(data: ReferenceInsertDTO): Promise<ReferenceDTO>;
  update(id: string, data: ReferenceUpdateDTO): Promise<ReferenceDTO | null>;
  delete(id: string): Promise<boolean>;
}
