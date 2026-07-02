import { Op } from "sequelize";
import EmailQueue from "../database/models/EmailQueue";
import emailService from "./emailService";

class EmailWorker {
  private isRunning: boolean = false;
  private intervalId: NodeJS.Timeout | null = null;
  private readonly checkInterval: number = 300000;

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    console.log("Email Worker started (checking every 5 minutes).");

    this.intervalId = setInterval(async () => {
      try {
        await this.processPendingEmails();
      } catch (error) {
        console.error("Error processing email queue:", error);
      }
    }, this.checkInterval);
  }

  public stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
    console.log("Email Worker stopped.");
  }

  private async processPendingEmails() {
    try {
      const pendingEmails = await EmailQueue.findAll({
        where: {
          SentAt: null,
          ScheduledSendTime: { [Op.lte]: new Date() },
        },
        order: [["CreatedAt", "ASC"]],
        limit: 10,
      });

      if (pendingEmails.length === 0) return;
      console.log(`Processing ${pendingEmails.length} pending email(s).`);

      const emailPromises = pendingEmails.map(async (email) => {
        try {
          await emailService.sendEmailInternalAsync(email);
          await EmailQueue.update({ SentAt: new Date(), ErrorMessage: "" }, { where: { IdEmailQueue: email.IdEmailQueue } });
        } catch (error: any) {
          const errMsg = `Failed at ${new Date().toISOString()}: ${error.message}`;
          console.error(`Error sending email ${email.IdEmailQueue}:`, error.message);
          await EmailQueue.update({ ErrorMessage: errMsg.substring(0, 1000) }, { where: { IdEmailQueue: email.IdEmailQueue } });
        }
      });

      await Promise.allSettled(emailPromises);
    } catch (error) {
      console.error("Error in processPendingEmails:", error);
    }
  }
}

export default new EmailWorker();
