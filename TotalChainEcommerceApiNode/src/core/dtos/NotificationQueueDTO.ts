export interface NotificationQueueDTO {
  NotificationQueueId: number;
  PhoneNumber: string;
  Message: string;
  OrderId: number;
  Status: string;
  RetryCount: number;
  ErrorMessage?: string | null;
  CreatedAt: Date;
  SentAt?: Date | null;
  ScheduledAt: Date;
}

export interface SendMessageDTO {
  OrderId: number;
  PhoneNumber: string;
  CustomerName: string;
}

export class NotificationMapper {
  static toDTO(model: any): NotificationQueueDTO {
    return {
      NotificationQueueId: model.NotificationQueueId,
      PhoneNumber: model.PhoneNumber,
      Message: model.Message,
      OrderId: model.OrderId,
      Status: model.Status,
      RetryCount: model.RetryCount,
      ErrorMessage: model.ErrorMessage || null,
      CreatedAt: model.CreatedAt,
      SentAt: model.SentAt || null,
      ScheduledAt: model.ScheduledAt,
    };
  }

  static toDTOList(models: any[]): NotificationQueueDTO[] {
    return models.map((m) => this.toDTO(m));
  }
}
