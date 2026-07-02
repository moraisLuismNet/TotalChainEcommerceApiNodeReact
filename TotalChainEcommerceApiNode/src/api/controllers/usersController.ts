import { Request, Response } from "express";
import userService from "../../services/userService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAllUsers(req: Request, res: Response) {
  try {
    const users = await userService.getAll();
    return ResponseHelper.success(res, "Users retrieved successfully", users);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve users", error.message);
  }
}

async function deleteUser(req: Request, res: Response) {
  try {
    const { email } = req.params;
    const success = await userService.delete(email, req.user?.email || "system");
    if (!success) return ResponseHelper.error(res, "User not found", undefined, 404);
    return ResponseHelper.noContent(res);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to delete user", error.message);
  }
}

async function updateUser(req: Request, res: Response) {
  try {
    const { email } = req.params;
    const user = await userService.update(email, req.body, req.user?.email || "system");
    if (!user) return ResponseHelper.error(res, "User not found", undefined, 404);
    return ResponseHelper.success(res, "User updated successfully", user);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to update user", error.message);
  }
}

export default { getAllUsers, deleteUser, updateUser };
