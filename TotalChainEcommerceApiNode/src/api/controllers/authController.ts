import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userService from "../../services/userService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

export const register = async (req: Request, res: Response) => {
  try {
    const result = await userService.register(req.body);
    res.cookie("token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 86400000,
    });
    return ResponseHelper.success(res, "User registered successfully", result, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Error registering user", error.message, 400);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const body = {
      Email: req.body.email || req.body.Email,
      Password: req.body.password || req.body.Password,
    };
    const result = await userService.login(body);
    if (!result) {
      return ResponseHelper.error(res, "Invalid email or password", undefined, 401);
    }
    res.cookie("token", result.Token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 86400000,
    });
    return ResponseHelper.success(res, "Login successful", result);
  } catch (error: any) {
    return ResponseHelper.error(res, "Error during login", error.message);
  }
};

export const logout = (_req: Request, res: Response) => {
  res.clearCookie("token");
  return ResponseHelper.success(res, "Logout successful");
};

export const getMe = (req: any, res: Response) => {
  if (!req.user) return ResponseHelper.error(res, "Not authenticated", undefined, 401);
  return ResponseHelper.success(res, "Current user profile", req.user);
};

export default { register, login, logout, getMe };
