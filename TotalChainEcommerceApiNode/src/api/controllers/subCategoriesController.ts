import { Request, Response } from "express";
import subCategoryService from "../../services/subCategoryService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAll(req: Request, res: Response) {
  try {
    const subCategories = await subCategoryService.getAll();
    return ResponseHelper.success(res, "SubCategories retrieved successfully", subCategories);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve subcategories", error.message);
  }
}

async function getById(req: Request, res: Response) {
  try {
    const subCategory = await subCategoryService.getById(req.params.id);
    if (!subCategory) return ResponseHelper.error(res, "SubCategory not found", undefined, 404);
    return ResponseHelper.success(res, "SubCategory retrieved successfully", subCategory);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

async function getByCategoryId(req: Request, res: Response) {
  try {
    const subCategories = await subCategoryService.getByCategoryId(req.params.categoryId);
    return ResponseHelper.success(res, "SubCategories by category", subCategories);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve subcategories", error.message);
  }
}

async function searchByName(req: Request, res: Response) {
  try {
    const subCategories = await subCategoryService.searchByName(req.params.text);
    return ResponseHelper.success(res, "Search results", subCategories);
  } catch (error: any) {
    return ResponseHelper.error(res, "Search failed", error.message);
  }
}

async function getSorted(req: Request, res: Response) {
  try {
    const ascending = req.query.ascending !== "false";
    const subCategories = await subCategoryService.getSortedByName(ascending);
    return ResponseHelper.success(res, "Sorted subcategories", subCategories);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to sort subcategories", error.message);
  }
}

async function create(req: Request, res: Response) {
  try {
    const subCategory = await subCategoryService.create(req.body, req.user?.email || "system");
    return ResponseHelper.success(res, "SubCategory created successfully", subCategory, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to create subcategory", error.message);
  }
}

async function update(req: Request, res: Response) {
  try {
    const subCategory = await subCategoryService.update(req.params.id, req.body, req.user?.email || "system");
    if (!subCategory) return ResponseHelper.error(res, "SubCategory not found", undefined, 404);
    return ResponseHelper.success(res, "SubCategory updated successfully", subCategory);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to update subcategory", error.message);
  }
}

async function remove(req: Request, res: Response) {
  try {
    const success = await subCategoryService.delete(req.params.id, req.user?.email || "system");
    if (!success) return ResponseHelper.error(res, "SubCategory not found", undefined, 404);
    return ResponseHelper.noContent(res);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to delete subcategory", error.message);
  }
}

export default { getAll, getById, getByCategoryId, searchByName, getSorted, create, update, remove };
