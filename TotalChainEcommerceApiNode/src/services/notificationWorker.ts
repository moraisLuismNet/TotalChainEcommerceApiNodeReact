import notificationService from "./notificationService";

class NotificationWorker {
  private isRunning: boolean = false;
  private intervalId: NodeJS.Timeout | null = null;
  private readonly checkInterval: number = 15000;

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    console.log("Notification Worker started (checking every 15 seconds).");

    this.intervalId = setInterval(async () => {
      try {
        await notificationService.processPending();
      } catch (error) {
        console.error("Error processing notification queue:", error);
      }
    }, this.checkInterval);
  }

  public stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
    console.log("Notification Worker stopped.");
  }
}

export default new NotificationWorker();
