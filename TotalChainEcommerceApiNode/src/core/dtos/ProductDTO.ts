export interface ProductDTO {
  Id: string;
  Code: string;
  Name: string;
  Description?: string | null;
  ImageProduct?: string | null;
  ReferenceId: string;
  ReferenceName?: string;
  SubCategoryName?: string;
  CategoryName?: string;
  UnitPrice: number;
  CostPrice: number;
  MinStock: number;
  Stock?: number;
  IsActive: boolean;
}

export interface ProductInsertDTO {
  Code: string;
  Name: string;
  Description?: string | null;
  ImageProduct?: string | null;
  ReferenceId: string;
  UnitPrice: number;
  CostPrice: number;
  MinStock?: number;
  InitialStock?: number;
}

export interface ProductUpdateDTO {
  Code?: string;
  Name?: string;
  Description?: string | null;
  ImageProduct?: string | null;
  ReferenceId?: string;
  UnitPrice?: number;
  CostPrice?: number;
  MinStock?: number;
  InitialStock?: number;
  IsActive?: boolean;
}

export class ProductMapper {
  static toDTO(product: any): ProductDTO {
    return {
      Id: product.Id,
      Code: product.Code,
      Name: product.Name,
      Description: product.Description || null,
      ImageProduct: product.ImageProduct || null,
      ReferenceId: product.ReferenceId,
      ReferenceName: product.ReferenceName || product.Reference?.Name || null,
      SubCategoryName: product.SubCategoryName || product.Reference?.SubCategory?.Name || null,
      CategoryName: product.CategoryName || product.Reference?.SubCategory?.Category?.Name || null,
      UnitPrice: Number(product.UnitPrice),
      CostPrice: Number(product.CostPrice),
      MinStock: product.MinStock || 5,
      Stock: product.TotalStock != null ? Number(product.TotalStock) : undefined,
      IsActive: Boolean(product.IsActive),
    };
  }

  static toDTOList(products: any[]): ProductDTO[] {
    return products.map((p) => this.toDTO(p));
  }
}
