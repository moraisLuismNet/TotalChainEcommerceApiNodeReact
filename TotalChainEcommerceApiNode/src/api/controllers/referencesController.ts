import { Request, Response } from "express";
import referenceService from "../../services/referenceService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAll(req: Request, res: Response) {
  try {
    const references = await referenceService.getAll();
    return ResponseHelper.success(res, "References retrieved successfully", references);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve references", error.message);
  }
}

async function getById(req: Request, res: Response) {
  try {
    const reference = await referenceService.getById(req.params.id);
    if (!reference) return ResponseHelper.error(res, "Reference not found", undefined, 404);
    return ResponseHelper.success(res, "Reference retrieved successfully", reference);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

async function getBySubCategoryId(req: Request, res: Response) {
  try {
    const references = await referenceService.getBySubCategoryId(req.params.subCategoryId);
    return ResponseHelper.success(res, "References by subcategory", references);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve references", error.message);
  }
}

async function searchByName(req: Request, res: Response) {
  try {
    const references = await referenceService.searchByName(req.params.text);
    return ResponseHelper.success(res, "Search results", references);
  } catch (error: any) {
    return ResponseHelper.error(res, "Search failed", error.message);
  }
}

async function getSorted(req: Request, res: Response) {
  try {
    const ascending = req.query.ascending !== "false";
    const references = await referenceService.getSortedByName(ascending);
    return ResponseHelper.success(res, "Sorted references", references);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to sort references", error.message);
  }
}

async function create(req: Request, res: Response) {
  try {
    const reference = await referenceService.create(req.body, req.user?.email || "system");
    return ResponseHelper.success(res, "Reference created successfully", reference, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to create reference", error.message);
  }
}

async function update(req: Request, res: Response) {
  try {
    const reference = await referenceService.update(req.params.id, req.body, req.user?.email || "system");
    if (!reference) return ResponseHelper.error(res, "Reference not found", undefined, 404);
    return ResponseHelper.success(res, "Reference updated successfully", reference);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to update reference", error.message);
  }
}

async function remove(req: Request, res: Response) {
  try {
    const success = await referenceService.delete(req.params.id, req.user?.email || "system");
    if (!success) return ResponseHelper.error(res, "Reference not found", undefined, 404);
    return ResponseHelper.noContent(res);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to delete reference", error.message);
  }
}

export default { getAll, getById, getBySubCategoryId, searchByName, getSorted, create, update, remove };
