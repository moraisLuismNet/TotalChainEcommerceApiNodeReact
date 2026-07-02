import EmailQueue from "../database/models/EmailQueue";
import { EmailQueueDTO, CreateEmailQueueDTO, UpdateEmailQueueDTO, EmailQueueMapper } from "../core/dtos/EmailQueueDTO";
import { IEmailQueueService } from "./interfaces/IEmailQueueService";

export class EmailQueueService implements IEmailQueueService {
  async getAllEmailQueues(): Promise<EmailQueueDTO[]> {
    const emailQueues = await EmailQueue.findAll({ order: [["CreatedAt", "DESC"]] });
    return EmailQueueMapper.toDTOList(emailQueues);
  }

  async getEmailQueue(id: number): Promise<EmailQueueDTO | null> {
    const emailQueue = await EmailQueue.findByPk(id);
    return emailQueue ? EmailQueueMapper.toDTO(emailQueue) : null;
  }

  async putEmailQueue(id: number, updateDto: UpdateEmailQueueDTO): Promise<void> {
    if (id !== updateDto.IdEmailQueue) throw new Error("ID mismatch");
    const emailQueue = await EmailQueue.findByPk(id);
    if (!emailQueue) throw new Error("Email queue not found");
    await emailQueue.update({
      ToEmail: updateDto.ToEmail,
      Subject: updateDto.Subject,
      Body: updateDto.Body,
      EmailType: updateDto.EmailType,
      ScheduledSendTime: updateDto.ScheduledSendTime,
      SentAt: updateDto.SentAt,
      ErrorMessage: updateDto.ErrorMessage || "",
      CreatedAt: updateDto.CreatedAt,
      OrderId: updateDto.OrderId,
    });
  }

  async postEmailQueue(createDto: CreateEmailQueueDTO): Promise<EmailQueueDTO> {
    const emailQueue = await EmailQueue.create({
      ToEmail: createDto.ToEmail,
      Subject: createDto.Subject,
      Body: createDto.Body,
      EmailType: createDto.EmailType || "General",
      ScheduledSendTime: createDto.ScheduledSendTime || new Date(),
      SentAt: createDto.SentAt,
      ErrorMessage: createDto.ErrorMessage || "",
      CreatedAt: createDto.CreatedAt || new Date(),
      OrderId: createDto.OrderId,
    });
    return EmailQueueMapper.toDTO(emailQueue);
  }

  async deleteEmailQueue(id: number): Promise<void> {
    const emailQueue = await EmailQueue.findByPk(id);
    if (!emailQueue) throw new Error("Email queue not found");
    await emailQueue.destroy();
  }
}

export default new EmailQueueService();
