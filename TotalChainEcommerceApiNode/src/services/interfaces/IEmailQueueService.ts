import { CreateEmailQueueDTO, EmailQueueDTO, UpdateEmailQueueDTO } from "../../core/dtos/EmailQueueDTO";

export interface IEmailQueueService {
  getAllEmailQueues(): Promise<EmailQueueDTO[]>;
  getEmailQueue(id: number): Promise<EmailQueueDTO | null>;
  putEmailQueue(id: number, updateEmailQueueDto: UpdateEmailQueueDTO): Promise<void>;
  postEmailQueue(createEmailQueueDto: CreateEmailQueueDTO): Promise<EmailQueueDTO>;
  deleteEmailQueue(id: number): Promise<void>;
}
