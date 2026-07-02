import { Request, Response } from "express";
import cartService from "../../services/cartService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

async function getCartDetails(req: Request, res: Response) {
  try {
    const cart = await cartService.getActiveCartWithDetails(req.params.email);
    if (!cart) return ResponseHelper.error(res, "No active cart found", undefined, 404);
    return ResponseHelper.success(res, "Cart details retrieved", cart.CartDetails || []);
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to get cart details", error.message);
  }
}

async function addToCart(req: Request, res: Response) {
  try {
    console.log("[addToCart] Request:", { email: req.params.email, body: req.body });
    const cart = await cartService.addItemToCart(req.params.email, req.body);
    return ResponseHelper.success(res, "Item added to cart", cart);
  } catch (error: any) {
    console.error("[addToCart] Error:", error);
    return ResponseHelper.error(res, "Failed to add item", error.message);
  }
}

async function removeFromCart(req: Request, res: Response) {
  try {
    const amount = req.query.amount ? parseInt(req.query.amount as string) : 1;
    await cartService.removeItemFromCart(req.params.email, req.params.productId, amount);
    return ResponseHelper.success(res, "Item removed from cart");
  } catch (error: any) {
    return ResponseHelper.error(res, "Failed to remove item", error.message);
  }
}

export { getCartDetails, addToCart, removeFromCart };
export default { getCartDetails, addToCart, removeFromCart };
