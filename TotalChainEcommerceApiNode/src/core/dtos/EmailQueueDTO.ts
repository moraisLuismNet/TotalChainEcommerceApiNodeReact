export interface EmailQueueDTO {
  IdEmailQueue: number;
  ToEmail: string;
  Subject: string;
  Body: string;
  EmailType: string;
  ScheduledSendTime: Date;
  SentAt: Date | null;
  ErrorMessage: string | null;
  CreatedAt: Date;
  OrderId: number | null;
}

export interface CreateEmailQueueDTO {
  ToEmail: string;
  Subject: string;
  Body: string;
  EmailType?: string;
  ScheduledSendTime?: Date;
  SentAt?: Date | null;
  ErrorMessage?: string | null;
  CreatedAt?: Date;
  OrderId?: number | null;
}

export interface UpdateEmailQueueDTO {
  IdEmailQueue: number;
  ToEmail: string;
  Subject: string;
  Body: string;
  EmailType: string;
  ScheduledSendTime: Date;
  SentAt?: Date | null;
  ErrorMessage?: string | null;
  CreatedAt: Date;
  OrderId?: number | null;
}

export class EmailQueueMapper {
  static toDTO(model: any): EmailQueueDTO {
    return {
      IdEmailQueue: model.IdEmailQueue,
      ToEmail: model.ToEmail,
      Subject: model.Subject,
      Body: model.Body,
      EmailType: model.EmailType,
      ScheduledSendTime: model.ScheduledSendTime,
      SentAt: model.SentAt,
      ErrorMessage: model.ErrorMessage,
      CreatedAt: model.CreatedAt,
      OrderId: model.OrderId,
    };
  }

  static toDTOList(models: any[]): EmailQueueDTO[] {
    return models.map((m) => this.toDTO(m));
  }
}
