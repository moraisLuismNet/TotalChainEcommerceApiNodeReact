export interface OrderDetailDTO {
  IdOrderDetail: number;
  OrderId: number;
  ProductId: string;
  Amount: number;
  Price: number;
  Total: number;
  ProductName?: string;
  ProductCode?: string;
  Product?: any;
}

export interface OrderDTO {
  IdOrder: number;
  OrderDate: Date;
  PaymentMethod: string;
  Total: number;
  UserEmail: string;
  CartId: number;
  Status?: string | null;
  OrderDetails?: OrderDetailDTO[];
}

export interface OrderCreateDTO {
  PaymentMethod: string;
}

export class OrderMapper {
  static toDTO(order: any): OrderDTO {
    return {
      IdOrder: order.IdOrder,
      OrderDate: order.OrderDate,
      PaymentMethod: order.PaymentMethod,
      Total: Number(order.Total),
      UserEmail: order.UserEmail,
      CartId: order.CartId,
      Status: order.Status || null,
      OrderDetails: Array.isArray(order.OrderDetails)
        ? order.OrderDetails.map((d: any) => ({
            IdOrderDetail: d.IdOrderDetail,
            OrderId: d.OrderId,
            ProductId: d.ProductId,
            Amount: d.Amount,
            Price: Number(d.Price),
            Total: Number(d.Price) * d.Amount,
            ProductName: d.Product?.Name || null,
            ProductCode: d.Product?.Code || null,
            Product: d.Product
              ? {
                  Id: d.Product.Id,
                  Name: d.Product.Name,
                  Code: d.Product.Code,
                  UnitPrice: Number(d.Product.UnitPrice),
                }
              : null,
          }))
        : null,
    };
  }

  static toDTOList(orders: any[]): OrderDTO[] {
    return orders.map((o) => this.toDTO(o));
  }
}
