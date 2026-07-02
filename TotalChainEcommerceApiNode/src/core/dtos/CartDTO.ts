export interface CartDetailDTO {
  IdCartDetail: number;
  CartId: number;
  ProductId: string;
  Amount: number;
  Price: number;
  Total: number;
  ProductName?: string;
  ProductCode?: string;
  ImageProduct?: string | null;
  Stock?: number;
  Product?: any;
}

export interface CartDTO {
  IdCart: number;
  UserEmail: string;
  TotalPrice: number;
  Enabled: boolean;
  CartDetails?: CartDetailDTO[];
}

export interface CartItemAddDTO {
  ProductId: string;
  Amount: number;
}

export interface CartItemUpdateDTO {
  ProductId: string;
  Amount: number;
}

export class CartMapper {
  static toDTO(cart: any): CartDTO {
    return {
      IdCart: cart.IdCart,
      UserEmail: cart.UserEmail,
      TotalPrice: Number(cart.TotalPrice),
      Enabled: Boolean(cart.Enabled),
      CartDetails: Array.isArray(cart.CartDetails)
        ? cart.CartDetails.map((d: any) => ({
            IdCartDetail: d.IdCartDetail,
            CartId: d.CartId,
            ProductId: d.ProductId,
            Amount: d.Amount,
            Price: Number(d.Price),
            Total: Number(d.Price) * d.Amount,
            ProductName: d.Product?.Name || null,
            ProductCode: d.Product?.Code || null,
            ImageProduct: d.Product?.ImageProduct || null,
          }))
        : [],
    };
  }

  static toDTOList(carts: any[]): CartDTO[] {
    return carts.map((c) => this.toDTO(c));
  }
}
