import { Request, Response } from "express";
import cartService from "../../services/cartService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getCartStatus(req: Request, res: Response) {
  try {
    const status = await cartService.getCartStatus(req.params.email);
    return ResponseHelper.success(res, "Cart status retrieved", status);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to get cart status", error.message);
  }
}

async function getCartByEmail(req: Request, res: Response) {
  try {
    const cart = await cartService.getCartByEmail(req.params.email);
    if (!cart) return ResponseHelper.error(res, "Cart not found", undefined, 404);
    return ResponseHelper.success(res, "Cart retrieved successfully", cart);
  } catch (error: any) {
    return ResponseHelper.error(res, "Server error", error.message);
  }
}

async function getAllCarts(req: Request, res: Response) {
  try {
    const carts = await cartService.getAllCarts();
    return ResponseHelper.success(res, "Carts retrieved successfully", carts);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to retrieve carts", error.message);
  }
}

async function disableCart(req: Request, res: Response) {
  try {
    const cartId = await cartService.disableCart(req.params.email);
    return ResponseHelper.success(res, "Cart disabled successfully", { cartId });
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to disable cart", error.message);
  }
}

async function enableCart(req: Request, res: Response) {
  try {
    const cart = await cartService.enableCart(req.params.email);
    return ResponseHelper.success(res, "Cart enabled successfully", cart);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to enable cart", error.message);
  }
}

async function getCartDetails(req: Request, res: Response) {
  try {
    const cart = await cartService.getActiveCartWithDetails(req.params.email);
    if (!cart) return ResponseHelper.error(res, "Cart not found", undefined, 404);
    return ResponseHelper.success(res, "Cart details retrieved", cart);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to get cart details", error.message);
  }
}

async function getCartCount(req: Request, res: Response) {
  try {
    const cart = await cartService.getActiveCartWithDetails(req.params.email);
    const count = cart?.CartDetails?.reduce((sum, d) => sum + d.Amount, 0) || 0;
    return ResponseHelper.success(res, "Cart count retrieved", { count });
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to get cart count", error.message);
  }
}

async function updateItem(req: Request, res: Response) {
  try {
    const cart = await cartService.updateItemInCart(req.params.email, req.body);
    return ResponseHelper.success(res, "Item updated in cart", cart);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to update item", error.message);
  }
}

async function addItem(req: Request, res: Response) {
  try {
    const cart = await cartService.addItemToCart(req.params.email, req.body);
    return ResponseHelper.success(res, "Item added to cart", cart);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to add item", error.message);
  }
}

async function removeItem(req: Request, res: Response) {
  try {
    const amount = req.query.amount ? parseInt(req.query.amount as string) : 1;
    await cartService.removeItemFromCart(req.params.email, req.params.productId, amount);
    return ResponseHelper.success(res, "Item removed from cart");
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to remove item", error.message);
  }
}

async function clearCart(req: Request, res: Response) {
  try {
    const cart = await cartService.clearCart(req.params.email);
    return ResponseHelper.success(res, "Cart cleared", cart);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to clear cart", error.message);
  }
}

export default { getCartStatus, getCartByEmail, getAllCarts, disableCart, enableCart, getCartDetails, getCartCount, updateItem, addItem, removeItem, clearCart };
