import { Request, Response } from "express";
import notificationService from "../../services/notificationService";
import notificationQueueRepository from "../../database/repositories/NotificationQueueRepository";
import { NotificationMapper } from "../../core/dtos/NotificationQueueDTO";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";
import { getOpenWAConfig, resolveEffectiveSessionId, ensureSessionActive } from "../../services/openwaHelper";

async function getAllMessages(req: Request, res: Response) {
  try {
    const messages = await notificationQueueRepository.getAllAsync();
    return ResponseHelper.success(res, "Messages retrieved", NotificationMapper.toDTOList(messages));
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve messages", error.message);
  }
}

async function sendMessage(req: Request, res: Response) {
  try {
    const { OrderId, PhoneNumber, CustomerName } = req.body;
    await notificationService.scheduleDeliveryNotification(OrderId, PhoneNumber, CustomerName);
    return ResponseHelper.success(res, "Message scheduled", undefined, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to send message", error.message);
  }
}

async function linkDevice(req: Request, res: Response) {
  try {
    const { baseUrl, sessionId, headers } = getOpenWAConfig();
    console.log(`[MESSAGES] baseUrl: ${baseUrl}, sessionId: ${sessionId}`);

    const effectiveId = await resolveEffectiveSessionId(baseUrl, sessionId, headers);
    console.log(`[MESSAGES] Using effective session ID: ${effectiveId}`);

    const statusResp = await fetch(`${baseUrl}/sessions/${encodeURIComponent(effectiveId)}`, { headers });
    if (statusResp.ok) {
      const sessionData = await statusResp.json();
      if (sessionData?.status === "ready") {
        return ResponseHelper.success(res, "Device already linked", { alreadyLinked: true, phone: sessionData.phone });
      }
    }

    await ensureSessionActive(baseUrl, effectiveId, headers);

    console.log(`[MESSAGES] Getting QR code for ${effectiveId}...`);
    const maxAttempts = 10;
    const delayMs = 3000;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const qrResp = await fetch(`${baseUrl}/sessions/${encodeURIComponent(effectiveId)}/qr`, { headers });
      if (qrResp.ok) {
        const qrData = await qrResp.json();
        return ResponseHelper.success(res, "Device linking info", qrData);
      }
      const errorBody = await qrResp.text();
      console.log(`[MESSAGES] QR attempt ${attempt}/${maxAttempts} failed (${qrResp.status}): ${errorBody}`);
      if (attempt < maxAttempts) {
        await new Promise(r => setTimeout(r, delayMs));
      }
    }

    return ResponseHelper.success(res, "QR code not ready after multiple attempts. Refresh and try again.", { qrCode: null });
  } catch (error: any) {
    console.error("[MESSAGES] linkDevice error:", error);
    return ResponseHelper.error(res, "Failed to get device link", error.message);
  }
}

async function getSessionStatus(req: Request, res: Response) {
  try {
    const { baseUrl, sessionId, headers } = getOpenWAConfig();
    const effectiveId = await resolveEffectiveSessionId(baseUrl, sessionId, headers);

    const response = await fetch(`${baseUrl}/sessions/${encodeURIComponent(effectiveId)}`, { headers });

    if (response.status === 404) {
      return ResponseHelper.success(res, "Session status", { status: "disconnected", phone: null });
    }

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenWA error: ${errorText}`);
    }

    const data = await response.json();
    return ResponseHelper.success(res, "Session status", data);
  } catch (error: any) {
    console.error("[MESSAGES] getSessionStatus error:", error);
    return ResponseHelper.error(res, "Failed to get session status", error.message);
  }
}

export default { getAllMessages, sendMessage, linkDevice, getSessionStatus };
