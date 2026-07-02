import notificationQueueRepository from "../database/repositories/NotificationQueueRepository";
import { INotificationService } from "./interfaces/INotificationService";
import { getOpenWAConfig, resolveEffectiveSessionId, ensureSessionActive } from "./openwaHelper";

export class NotificationService implements INotificationService {
  async scheduleDeliveryNotification(orderId: number, phoneNumber: string, customerName: string): Promise<void> {
    const now = new Date();
    const delays = [0, 1, 2];
    const messages = [
      `Hello ${customerName}, your order #${orderId} is out for delivery!`,
      `Hello ${customerName}, your order #${orderId} is in transit!`,
      `Hello ${customerName}, your order #${orderId} has been delivered! Enjoy your purchase!`,
    ];

    for (let i = 0; i < delays.length; i++) {
      const scheduledAt = new Date(now.getTime() + delays[i] * 60 * 1000);
      await notificationQueueRepository.create({
        PhoneNumber: phoneNumber,
        Message: messages[i],
        OrderId: orderId,
        Status: "Pending",
        RetryCount: 0,
        CreatedAt: now,
        ScheduledAt: scheduledAt,
      });
    }
  }

  async processPending(): Promise<void> {
    const pending = await notificationQueueRepository.getScheduledReadyAsync();
    if (pending.length === 0) return;

    const { baseUrl, sessionId, headers } = getOpenWAConfig();
    const effectiveId = await resolveEffectiveSessionId(baseUrl, sessionId, headers);
    await ensureSessionActive(baseUrl, effectiveId, headers);

    for (const notification of pending) {
      try {
        const url = `${baseUrl}/sessions/${encodeURIComponent(effectiveId)}/messages/send-text`;

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-API-Key": headers["X-API-Key"],
          },
          body: JSON.stringify({
            chatId: `${notification.PhoneNumber}@c.us`,
            text: notification.Message,
          }),
        });

        if (response.ok) {
          await notificationQueueRepository.update(notification.NotificationQueueId, {
            Status: "Sent",
            SentAt: new Date(),
          } as any);
        } else {
          const errorText = await response.text();
          throw new Error(`HTTP ${response.status}: ${errorText}`);
        }
      } catch (error: any) {
        const newRetryCount = notification.RetryCount + 1;
        const updateData: any = { RetryCount: newRetryCount, ErrorMessage: error.message?.substring(0, 500) };

        if (newRetryCount >= 3) {
          updateData.Status = "Failed";
        }

        await notificationQueueRepository.update(notification.NotificationQueueId, updateData as any);
      }
    }
  }
}

export default new NotificationService();
