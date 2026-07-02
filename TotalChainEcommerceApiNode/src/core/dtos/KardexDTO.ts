export interface KardexDTO {
  Id: number;
  ProductId: string;
  ProductName?: string;
  ProductCode?: string;
  Date: Date;
  MovementType: string;
  Quantity: number;
  StockBefore: number;
  StockAfter: number;
}

export interface KardexMovementDTO {
  ProductId: string;
  Quantity: number;
}

export class KardexMapper {
  static toDTO(kardex: any): KardexDTO {
    return {
      Id: kardex.Id,
      ProductId: kardex.ProductId,
      ProductName: kardex.ProductName || kardex.Product?.Name || null,
      ProductCode: kardex.ProductCode || kardex.Product?.Code || null,
      Date: kardex.Date,
      MovementType: kardex.MovementType,
      Quantity: kardex.Quantity,
      StockBefore: kardex.StockBefore,
      StockAfter: kardex.StockAfter,
    };
  }

  static toDTOList(kardexes: any[]): KardexDTO[] {
    return kardexes.map((k) => this.toDTO(k));
  }
}
