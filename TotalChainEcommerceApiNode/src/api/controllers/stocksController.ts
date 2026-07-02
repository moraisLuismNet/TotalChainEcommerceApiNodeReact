import { Request, Response } from "express";
import stockService from "../../services/stockService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAll(req: Request, res: Response) {
  try {
    const stocks = await stockService.getAll();
    return ResponseHelper.success(res, "Stocks retrieved successfully", stocks);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve stocks", error.message);
  }
}

async function getByProductId(req: Request, res: Response) {
  try {
    const stocks = await stockService.getByProductId(req.params.productId);
    return ResponseHelper.success(res, "Stocks by product", stocks);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve stocks", error.message);
  }
}

async function create(req: Request, res: Response) {
  try {
    const stock = await stockService.create(req.body);
    return ResponseHelper.success(res, "Stock created", stock, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to create stock", error.message);
  }
}

async function update(req: Request, res: Response) {
  try {
    const stock = await stockService.update(req.params.id, req.body);
    return ResponseHelper.success(res, "Stock updated", stock);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to update stock", error.message);
  }
}

async function remove(req: Request, res: Response) {
  try {
    const success = await stockService.delete(req.params.id);
    if (!success) return ResponseHelper.error(res, "Stock not found", undefined, 404);
    return ResponseHelper.noContent(res);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to delete stock", error.message);
  }
}

export default { getAll, getByProductId, create, update, remove };
