import { Request, Response } from "express";
import orderService from "../../services/orderService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getAllOrders(req: Request, res: Response) {
  try {
    const orders = await orderService.getAll();
    return ResponseHelper.success(res, "Orders retrieved successfully", orders);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve orders", error.message);
  }
}

async function getOrders(req: Request, res: Response) {
  try {
    const { email } = req.params;
    if (!email) return ResponseHelper.error(res, "Email is required", undefined, 400);
    const orders = await orderService.getByUserEmail(email);
    return ResponseHelper.success(res, "User orders retrieved", orders);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

async function createOrderFromCart(req: Request, res: Response) {
  try {
    const { email } = req.params;
    const paymentMethod = req.body?.PaymentMethod || "Credit Card";
    const order = await orderService.createOrderFromCart(email, paymentMethod, req.user?.email || "system");
    return ResponseHelper.success(res, "Order created from cart", order, 201);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to create order", error.message);
  }
}

async function cancelOrder(req: Request, res: Response) {
  try {
    const email = req.user?.email;
    if (!email) return ResponseHelper.error(res, "Authentication required", undefined, 401);
    const oid = parseInt(req.params.id);
    if (!oid) return ResponseHelper.error(res, "Valid order ID is required", undefined, 400);
    const result = await orderService.cancelOrder(oid, email);
    return ResponseHelper.success(res, "Order cancelled and cart restored", result);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to cancel order", error.message);
  }
}

export default { getAllOrders, getOrders, createOrderFromCart, cancelOrder };
