import { IBaseRepository } from "./IBaseRepository";
import { NotificationQueue } from "../../models/NotificationQueue";

export interface INotificationQueueRepository extends IBaseRepository<NotificationQueue> {
  getAllAsync(): Promise<NotificationQueue[]>;
  getByUserEmail(email: string): Promise<NotificationQueue[]>;
  getPendingAsync(): Promise<NotificationQueue[]>;
  getScheduledReadyAsync(): Promise<NotificationQueue[]>;
  getByOrderIdAsync(orderId: number): Promise<NotificationQueue[]>;
}
