import { CheckoutSessionResponseDTO, CreateCheckoutSessionDTO } from "../../core/dtos/StripeDTOs";

export interface IStripeService {
  createCheckoutSessionAsync(request: CreateCheckoutSessionDTO): Promise<CheckoutSessionResponseDTO>;
  confirmPaymentAsync(sessionId: string): Promise<number | null>;
  handleWebhookAsync(json: string, stripeSignature: string): Promise<boolean>;
}
