export interface INotificationService {
  scheduleDeliveryNotification(orderId: number, phoneNumber: string, customerName: string): Promise<void>;
  processPending(): Promise<void>;
}
