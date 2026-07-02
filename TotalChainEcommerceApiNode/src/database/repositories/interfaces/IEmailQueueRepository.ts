import { EmailQueue } from "../../models/EmailQueue";

export interface IEmailQueueRepository {
  getAll(): Promise<EmailQueue[]>;
  getByRecipientEmail(email: string): Promise<EmailQueue[]>;
  getById(id: number): Promise<EmailQueue | null>;
  add(emailQueue: Partial<EmailQueue>): Promise<EmailQueue>;
  update(emailQueue: Partial<EmailQueue>): Promise<void>;
  delete(id: number): Promise<void>;
  save(): Promise<void>;
}
