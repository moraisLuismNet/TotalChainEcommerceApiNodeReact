import { Request, Response } from "express";
import shipmentService from "../../services/shipmentService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAll(req: Request, res: Response) {
  try {
    const shipments = await shipmentService.getAll();
    return ResponseHelper.success(res, "Shipments retrieved successfully", shipments);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve shipments", error.message);
  }
}

async function getByOrderId(req: Request, res: Response) {
  try {
    const shipment = await shipmentService.getByOrderId(parseInt(req.params.orderId));
    if (!shipment) return ResponseHelper.error(res, "Shipment not found", undefined, 404);
    return ResponseHelper.success(res, "Shipment retrieved", shipment);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

async function getByTrackingNumber(req: Request, res: Response) {
  try {
    const shipment = await shipmentService.getByTrackingNumber(req.params.trackingNumber);
    if (!shipment) return ResponseHelper.error(res, "Shipment not found", undefined, 404);
    return ResponseHelper.success(res, "Shipment retrieved", shipment);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

async function getMyShipments(req: Request, res: Response) {
  try {
    const userEmail = (req as any).user?.email;
    if (!userEmail) return ResponseHelper.error(res, "User not authenticated", undefined, 401);
    const shipments = await shipmentService.getByUserEmail(userEmail);
    return ResponseHelper.success(res, "Your shipments retrieved", shipments);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

export default { getAll, getByOrderId, getByTrackingNumber, getMyShipments };
