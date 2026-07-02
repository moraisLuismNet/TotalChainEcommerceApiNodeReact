export interface CategoryDTO {
  Id: string;
  Name: string;
  Description?: string | null;
  IsActive: boolean;
  SubCategoryCount?: number;
}

export interface CategoryInsertDTO {
  Name: string;
  Description?: string | null;
}

export interface CategoryUpdateDTO {
  Name: string;
  Description?: string | null;
  IsActive: boolean;
}

export class CategoryMapper {
  static toDTO(category: any): CategoryDTO {
    return {
      Id: category.Id,
      Name: category.Name,
      Description: category.Description || null,
      IsActive: Boolean(category.IsActive),
      SubCategoryCount: category.SubCategoryCount ?? category.SubCategories?.length ?? 0,
    };
  }

  static toDTOList(categories: any[]): CategoryDTO[] {
    return categories.map((c) => this.toDTO(c));
  }
}
