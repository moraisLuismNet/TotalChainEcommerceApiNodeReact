import { BaseRepository } from "./BaseRepository";
import { NotificationQueue } from "../models/NotificationQueue";
import { INotificationQueueRepository } from "./interfaces/INotificationQueueRepository";
import { Op, QueryTypes } from "sequelize";

export class NotificationQueueRepository
  extends BaseRepository<NotificationQueue>
  implements INotificationQueueRepository
{
  constructor() {
    super(NotificationQueue);
  }

  async getAllAsync(): Promise<NotificationQueue[]> {
    return await this.findAll({ order: [["CreatedAt", "DESC"]] });
  }

  async getByUserEmail(email: string): Promise<NotificationQueue[]> {
    return await this.model.sequelize!.query(
      `SELECT n.* FROM "NotificationQueues" n
       INNER JOIN "Orders" o ON n."OrderId" = o."IdOrder"
       WHERE o."UserEmail" = :email
       ORDER BY n."CreatedAt" DESC`,
      { replacements: { email }, type: QueryTypes.SELECT }
    );
  }

  async getPendingAsync(): Promise<NotificationQueue[]> {
    return await this.findAll({
      where: { Status: "Pending" },
      order: [["CreatedAt", "ASC"]],
    });
  }

  async getScheduledReadyAsync(): Promise<NotificationQueue[]> {
    return await this.findAll({
      where: {
        Status: "Pending",
        ScheduledAt: { [Op.lte]: new Date() },
      },
      order: [["ScheduledAt", "ASC"]],
    });
  }

  async getByOrderIdAsync(orderId: number): Promise<NotificationQueue[]> {
    return await this.findAll({ where: { OrderId: orderId } });
  }
}

export default new NotificationQueueRepository();
