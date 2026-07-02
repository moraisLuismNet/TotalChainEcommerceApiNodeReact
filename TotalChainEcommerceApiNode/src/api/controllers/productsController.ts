import { Request, Response } from "express";
import productService from "../../services/productService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAll(req: Request, res: Response) {
  try {
    const products = await productService.getAll();
    return ResponseHelper.success(res, "Products retrieved successfully", products);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve products", error.message);
  }
}

async function getById(req: Request, res: Response) {
  try {
    const product = await productService.getById(req.params.id);
    if (!product) return ResponseHelper.error(res, "Product not found", undefined, 404);
    return ResponseHelper.success(res, "Product retrieved successfully", product);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

async function getByReferenceId(req: Request, res: Response) {
  try {
    const products = await productService.getByReferenceId(req.params.referenceId);
    return ResponseHelper.success(res, "Products by reference", products);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve products", error.message);
  }
}

async function searchByName(req: Request, res: Response) {
  try {
    const products = await productService.searchByName(req.params.text);
    return ResponseHelper.success(res, "Search results", products);
  } catch (error: any) {
    return ResponseHelper.error(res, "Search failed", error.message);
  }
}

async function searchByCode(req: Request, res: Response) {
  try {
    const products = await productService.searchByCode(req.params.code);
    return ResponseHelper.success(res, "Search results", products);
  } catch (error: any) {
    return ResponseHelper.error(res, "Search failed", error.message);
  }
}

async function getSorted(req: Request, res: Response) {
  try {
    const ascending = req.query.ascending !== "false";
    const products = await productService.getSortedByName(ascending);
    return ResponseHelper.success(res, "Sorted products", products);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to sort products", error.message);
  }
}

async function create(req: Request, res: Response) {
  try {
    const product = await productService.create(req.body, req.user?.email || "system");
    return ResponseHelper.success(res, "Product created successfully", product, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to create product", error.message);
  }
}

async function update(req: Request, res: Response) {
  try {
    const product = await productService.update(req.params.id, req.body, req.user?.email || "system");
    if (!product) return ResponseHelper.error(res, "Product not found", undefined, 404);
    return ResponseHelper.success(res, "Product updated successfully", product);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to update product", error.message);
  }
}

async function remove(req: Request, res: Response) {
  try {
    const success = await productService.delete(req.params.id, req.user?.email || "system");
    if (!success) return ResponseHelper.error(res, "Product not found", undefined, 404);
    return ResponseHelper.noContent(res);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to delete product", error.message);
  }
}

async function updateStock(req: Request, res: Response) {
  try {
    const amount = parseInt(req.params.amount);
    const result = await productService.updateStock(req.params.id, amount);
    return ResponseHelper.success(res, `Stock updated by ${amount} units`, result);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to update stock", error.message, 400);
  }
}

export default { getAll, getById, getByReferenceId, searchByName, searchByCode, getSorted, create, update, remove, updateStock };
