import { Request, Response } from "express";
import kardexService from "../../services/kardexService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAll(req: Request, res: Response) {
  try {
    const entries = await kardexService.getAll();
    return ResponseHelper.success(res, "Kardex entries retrieved", entries);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve kardex entries", error.message);
  }
}

async function getByProductId(req: Request, res: Response) {
  try {
    const entries = await kardexService.getByProductId(req.params.productId);
    return ResponseHelper.success(res, "Kardex entries by product", entries);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve kardex entries", error.message);
  }
}

async function registerEntry(req: Request, res: Response) {
  try {
    const { ProductId, Quantity } = req.body;
    const entry = await kardexService.registerEntry(ProductId, Quantity);
    return ResponseHelper.success(res, "Entry registered", entry, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to register entry", error.message);
  }
}

async function registerExit(req: Request, res: Response) {
  try {
    const { ProductId, Quantity } = req.body;
    const exit = await kardexService.registerExit(ProductId, Quantity);
    return ResponseHelper.success(res, "Exit registered", exit, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to register exit", error.message);
  }
}

export default { getAll, getByProductId, registerEntry, registerExit };
