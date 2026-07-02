export interface ReferenceDTO {
  Id: string;
  Name: string;
  Description?: string | null;
  SubCategoryId: string;
  SubCategoryName?: string;
  CategoryName?: string;
  IsActive: boolean;
  ProductCount?: number;
}

export interface ReferenceInsertDTO {
  Name: string;
  Description?: string | null;
  SubCategoryId: string;
}

export interface ReferenceUpdateDTO {
  Name: string;
  Description?: string | null;
  SubCategoryId: string;
  IsActive: boolean;
}

export class ReferenceMapper {
  static toDTO(reference: any): ReferenceDTO {
    return {
      Id: reference.Id,
      Name: reference.Name,
      Description: reference.Description || null,
      SubCategoryId: reference.SubCategoryId,
      SubCategoryName: reference.SubCategoryName || reference.SubCategory?.Name || null,
      CategoryName: reference.CategoryName || reference.SubCategory?.Category?.Name || null,
      IsActive: Boolean(reference.IsActive),
      ProductCount: reference.ProductCount ?? reference.Products?.length ?? 0,
    };
  }

  static toDTOList(references: any[]): ReferenceDTO[] {
    return references.map((r) => this.toDTO(r));
  }
}
