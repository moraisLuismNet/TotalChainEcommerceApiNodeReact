import EmailQueue from "../database/models/EmailQueue";
import { emailConfig } from "../core/config/emailConfig";
import { IEmailService } from "./interfaces/IEmailService";

export class EmailService implements IEmailService {
  async sendEmailAsync(toEmail: string, subject: string, body: string, emailType: string, orderId: number | null = null): Promise<void> {
    let sentAt: Date | null = null;

    try {
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": emailConfig.BrevoApiKey,
          accept: "application/json",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: { email: emailConfig.FromEmail, name: emailConfig.FromName },
          to: [{ email: toEmail }],
          subject,
          htmlContent: body,
        }),
      });

      if (response.ok) {
        sentAt = new Date();
        console.log(`[Email] Sent ${emailType} to ${toEmail}`);
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error(`[Email] Send failed (${response.status}):`, errorData);
      }
    } catch (err) {
      console.error("[Email] Send error:", err);
    }

    try {
      await EmailQueue.create({
        ToEmail: toEmail,
        Subject: subject,
        Body: body,
        EmailType: emailType,
        ScheduledSendTime: new Date(),
        SentAt: sentAt,
        ErrorMessage: sentAt ? "" : "Pending retry",
        OrderId: orderId,
        CreatedAt: new Date(),
      });
      console.log(`[Email] Logged ${emailType} to ${toEmail}${sentAt ? " (sent)" : " (queued for retry)"}`);
    } catch (error) {
      console.error("Error logging email:", error);
      throw error;
    }
  }

  async sendEmailInternalAsync(email: EmailQueue): Promise<void> {
    const data = {
      sender: { email: emailConfig.FromEmail, name: emailConfig.FromName },
      to: [{ email: email.ToEmail }],
      subject: email.Subject,
      htmlContent: email.Body,
    };

    try {
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": emailConfig.BrevoApiKey,
          accept: "application/json",
          "content-type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`Failed to send email: ${response.status} - ${JSON.stringify(errorData)}`);
      }
    } catch (error: any) {
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }
}

export default new EmailService();
