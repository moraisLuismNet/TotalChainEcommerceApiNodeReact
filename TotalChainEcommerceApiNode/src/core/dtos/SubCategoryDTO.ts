export interface SubCategoryDTO {
  Id: string;
  Name: string;
  Description?: string | null;
  CategoryId: string;
  CategoryName?: string;
  IsActive: boolean;
  ReferenceCount?: number;
}

export interface SubCategoryInsertDTO {
  Name: string;
  Description?: string | null;
  CategoryId: string;
}

export interface SubCategoryUpdateDTO {
  Name: string;
  Description?: string | null;
  CategoryId: string;
  IsActive: boolean;
}

export class SubCategoryMapper {
  static toDTO(subCategory: any): SubCategoryDTO {
    return {
      Id: subCategory.Id,
      Name: subCategory.Name,
      Description: subCategory.Description || null,
      CategoryId: subCategory.CategoryId,
      CategoryName: subCategory.CategoryName || subCategory.Category?.Name || null,
      IsActive: Boolean(subCategory.IsActive),
      ReferenceCount: subCategory.ReferenceCount ?? subCategory.References?.length ?? 0,
    };
  }

  static toDTOList(subCategories: any[]): SubCategoryDTO[] {
    return subCategories.map((s) => this.toDTO(s));
  }
}
