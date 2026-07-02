import Stripe from "stripe";
import { stripeConfig } from "../core/config/stripeConfig";
import { IStripeService } from "./interfaces/IStripeService";
import { CheckoutSessionResponseDTO, CreateCheckoutSessionDTO } from "../core/dtos/StripeDTOs";
import orderService from "./orderService";
import shipmentService from "./shipmentService";
import notificationService from "./notificationService";
import userService from "./userService";

export class StripeService implements IStripeService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(stripeConfig.secretKey, { apiVersion: "2024-06-20" as any });
  }

  async createCheckoutSessionAsync(request: CreateCheckoutSessionDTO): Promise<CheckoutSessionResponseDTO> {
    if (!request.Amount || isNaN(request.Amount) || request.Amount <= 0) {
      throw new Error("Amount must be a valid number greater than 0");
    }

    const unitAmount = Math.round(request.Amount * 100);
    const session = await this.stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      locale: "es",
      line_items: [{
        price_data: {
          currency: request.Currency || "eur",
          unit_amount: unitAmount,
          product_data: { name: "Payment for your order" },
        },
        quantity: 1,
      }],
      mode: "payment",
      success_url: `${stripeConfig.successUrl}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${stripeConfig.cancelUrl}`,
      metadata: { user_email: request.UserEmail },
    });

    return { SessionId: session.id, SessionUrl: session.url || "", PublishableKey: stripeConfig.publishableKey };
  }

  async confirmPaymentAsync(sessionId: string): Promise<number | null> {
    try {
      const session = await this.stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status === "paid") {
        const userEmail = session.metadata?.user_email;
        if (userEmail) {
          try {
            const order = await orderService.createOrderFromCart(userEmail);
            await orderService.clearCartAfterPayment(order.IdOrder);
            await this.afterPaymentConfirmed(order.IdOrder, userEmail);
            return order.IdOrder;
          } catch (createError: any) {
            // Handle race condition: if the webhook already created the order,
            // the cart is already empty/disabled. Check for recently created orders.
            const userOrders = await orderService.getByUserEmail(userEmail);
            if (userOrders && userOrders.length > 0) {
              const mostRecentOrder = userOrders[0];
              const orderTime = new Date(mostRecentOrder.OrderDate).getTime();
              const now = Date.now();
              if (now - orderTime < 10 * 60 * 1000) { // 10 minutes
                console.log(`[STRIPE] Order already created (likely by webhook): ${mostRecentOrder.IdOrder}`);
                return mostRecentOrder.IdOrder;
              }
            }
            throw createError;
          }
        }
      }
      return null;
    } catch (ex) {
      console.error("[STRIPE] confirmPaymentAsync error:", ex);
      return null;
    }
  }

  async handleWebhookAsync(json: string, _stripeSignature: string): Promise<boolean> {
    try {
      const event = JSON.parse(json);
      if (event.type === "checkout.session.completed") {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session?.payment_status === "paid") {
          const userEmail = session.metadata?.user_email;
          if (userEmail) {
            try {
              const order = await orderService.createOrderFromCart(userEmail);
              await orderService.clearCartAfterPayment(order.IdOrder);
              await this.afterPaymentConfirmed(order.IdOrder, userEmail);
            } catch (e: any) {
              console.error("Webhook error:", e.message);
            }
            return true;
          }
        }
      }
      return true;
    } catch (ex) {
      console.error("[WEBHOOK] Error:", ex);
      return false;
    }
  }

  private async afterPaymentConfirmed(orderId: number, userEmail: string): Promise<void> {
    try {
      const user = await userService.getUserByEmail(userEmail);
      const destAddress = user?.Address || userEmail;
      const phoneNumber = user?.PhoneNumber;

      await shipmentService.createShipment(orderId, userEmail, destAddress);

      if (phoneNumber) {
        const userName = userEmail.split("@")[0];
        const formattedName = userName.charAt(0).toUpperCase() + userName.slice(1);
        await notificationService.scheduleDeliveryNotification(orderId, phoneNumber, formattedName);
      }
    } catch (err) {
      console.error("[STRIPE] afterPaymentConfirmed error:", err);
    }
  }
}

export default new StripeService();
