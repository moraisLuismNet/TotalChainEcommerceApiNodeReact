import { Request, Response } from "express";
import stripeService from "../../services/stripeService";
import { ResponseHelper } from "../../core/helpers/ResponseHelper";

export class PaymentController {
  async createCheckoutSession(req: Request, res: Response) {
    try {
      const response = await stripeService.createCheckoutSessionAsync(req.body);
      return ResponseHelper.success(res, "Checkout session created", response);
    } catch (ex: any) {
      return ResponseHelper.error(res, "Error creating checkout session", ex.message, 400);
    }
  }

  async confirmPayment(req: Request, res: Response) {
    try {
      const orderId = await stripeService.confirmPaymentAsync(req.body.SessionId);
      if (orderId) return ResponseHelper.success(res, "Payment confirmed", { orderId });
      return ResponseHelper.error(res, "Payment confirmation failed", undefined, 400);
    } catch (ex: any) {
      return ResponseHelper.error(res, "Error confirming payment", ex.message, 400);
    }
  }

  async webhook(req: Request, res: Response) {
    const json = JSON.stringify(req.body);
    const stripeSignature = req.headers["stripe-signature"] as string;
    try {
      const success = await stripeService.handleWebhookAsync(json, stripeSignature);
      return success ? res.sendStatus(200) : res.sendStatus(400);
    } catch {
      return res.sendStatus(400);
    }
  }
}

export default new PaymentController();
