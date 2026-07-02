export interface IEmailService {
  sendEmailAsync(toEmail: string, subject: string, body: string, emailType: string, orderId?: number | null): Promise<void>;
}
