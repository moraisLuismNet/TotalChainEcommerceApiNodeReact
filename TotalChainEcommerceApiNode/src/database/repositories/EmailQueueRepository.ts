import { EmailQueue } from "../models/EmailQueue";
import { IEmailQueueRepository } from "./interfaces/IEmailQueueRepository";
import { QueryTypes, Op } from "sequelize";

export class EmailQueueRepository implements IEmailQueueRepository {
  async getAll(): Promise<EmailQueue[]> {
    return await EmailQueue.findAll({ order: [["CreatedAt", "DESC"]] });
  }

  async getByRecipientEmail(email: string): Promise<EmailQueue[]> {
    return await EmailQueue.findAll({
      where: { ToEmail: email },
      order: [["CreatedAt", "DESC"]],
    });
  }

  async getById(id: number): Promise<EmailQueue | null> {
    return await EmailQueue.findByPk(id);
  }

  async add(emailQueue: Partial<EmailQueue>): Promise<EmailQueue> {
    return await EmailQueue.create(emailQueue as any);
  }

  async update(emailQueue: Partial<EmailQueue>): Promise<void> {
    const id = emailQueue.IdEmailQueue;
    if (!id) throw new Error("EmailQueue IdEmailQueue is required for update");
    await EmailQueue.update(emailQueue, { where: { IdEmailQueue: id } });
  }

  async delete(id: number): Promise<void> {
    await EmailQueue.destroy({ where: { IdEmailQueue: id } });
  }

  async save(): Promise<void> {
    // No-op in Sequelize
  }
}

export default new EmailQueueRepository();
