import { Request, Response } from "express";
import auditLogService from "../../services/auditLogService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAll(req: Request, res: Response) {
  try {
    const logs = await auditLogService.getAll();
    return ResponseHelper.success(res, "Audit logs retrieved", logs);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve audit logs", error.message);
  }
}

async function getByEntity(req: Request, res: Response) {
  try {
    const logs = await auditLogService.getByEntity(req.params.entityName, req.params.entityId);
    return ResponseHelper.success(res, "Audit logs by entity", logs);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve audit logs", error.message);
  }
}

export default { getAll, getByEntity };
