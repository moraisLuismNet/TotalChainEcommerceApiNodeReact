export interface CheckoutSessionResponseDTO {
  SessionId: string;
  SessionUrl: string;
  PublishableKey: string;
}

export interface ConfirmPaymentDTO {
  SessionId: string;
}

export interface CreateCheckoutSessionDTO {
  Amount: number;
  Currency: string;
  UserEmail: string;
}
