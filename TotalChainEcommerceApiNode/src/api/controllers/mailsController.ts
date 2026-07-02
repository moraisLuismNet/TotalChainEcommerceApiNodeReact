import { Request, Response } from "express";
import emailQueueService from "../../services/emailQueueService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAllMails(req: Request, res: Response) {
  try {
    const user = (req as any).user;
    if (!user) return ResponseHelper.error(res, "Not authenticated", undefined, 401);

    if (user.role === "Admin") {
      const queues = await emailQueueService.getAllEmailQueues();
      return ResponseHelper.success(res, "All email queues retrieved", queues);
    }

    const queues = await emailQueueService.getAllEmailQueues();
    const ownMails = queues.filter((q) => q.ToEmail === user.email);
    return ResponseHelper.success(res, "Your emails retrieved", ownMails);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve emails", error.message);
  }
}

async function sendMail(req: Request, res: Response) {
  try {
    const queue = await emailQueueService.postEmailQueue(req.body);
    return ResponseHelper.success(res, "Mail queued for sending", queue, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to queue mail", error.message);
  }
}

export default { getAllMails, sendMail };
