import { Request, Response } from "express";
import categoryService from "../../services/categoryService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAll(req: Request, res: Response) {
  try {
    const categories = await categoryService.getAll();
    return ResponseHelper.success(res, "Categories retrieved successfully", categories);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve categories", error.message);
  }
}

async function getById(req: Request, res: Response) {
  try {
    const category = await categoryService.getById(req.params.id);
    if (!category) return ResponseHelper.error(res, "Category not found", undefined, 404);
    return ResponseHelper.success(res, "Category retrieved successfully", category);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

async function searchByName(req: Request, res: Response) {
  try {
    const categories = await categoryService.searchByName(req.params.text);
    return ResponseHelper.success(res, "Search results", categories);
  } catch (error: any) {
    return ResponseHelper.error(res, "Search failed", error.message);
  }
}

async function getSorted(req: Request, res: Response) {
  try {
    const ascending = req.query.ascending !== "false";
    const categories = await categoryService.getSortedByName(ascending);
    return ResponseHelper.success(res, "Sorted categories", categories);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to sort categories", error.message);
  }
}

async function create(req: Request, res: Response) {
  try {
    const category = await categoryService.create(req.body, req.user?.email || "system");
    return ResponseHelper.success(res, "Category created successfully", category, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to create category", error.message);
  }
}

async function update(req: Request, res: Response) {
  try {
    const category = await categoryService.update(req.params.id, req.body, req.user?.email || "system");
    if (!category) return ResponseHelper.error(res, "Category not found", undefined, 404);
    return ResponseHelper.success(res, "Category updated successfully", category);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to update category", error.message);
  }
}

async function remove(req: Request, res: Response) {
  try {
    const success = await categoryService.delete(req.params.id, req.user?.email || "system");
    if (!success) return ResponseHelper.error(res, "Category not found", undefined, 404);
    return ResponseHelper.noContent(res);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to delete category", error.message);
  }
}

export default { getAll, getById, searchByName, getSorted, create, update, remove };
