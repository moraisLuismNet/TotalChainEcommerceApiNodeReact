export interface StockDTO {
  Id: string;
  ProductId: string;
  ProductName?: string;
  ProductCode?: string;
  Quantity: number;
  Warehouse: string;
  CreatedAt: Date;
  CreatedBy: string;
  UpdatedAt?: Date | null;
  UpdatedBy?: string | null;
}

export class StockMapper {
  static toDTO(stock: any): StockDTO {
    return {
      Id: stock.Id,
      ProductId: stock.ProductId,
      ProductName: stock.ProductName || stock.Product?.Name || null,
      ProductCode: stock.ProductCode || stock.Product?.Code || null,
      Quantity: stock.Quantity,
      Warehouse: stock.Warehouse,
      CreatedAt: stock.CreatedAt,
      CreatedBy: stock.CreatedBy,
      UpdatedAt: stock.UpdatedAt || null,
      UpdatedBy: stock.UpdatedBy || null,
    };
  }

  static toDTOList(stocks: any[]): StockDTO[] {
    return stocks.map((s) => this.toDTO(s));
  }
}
