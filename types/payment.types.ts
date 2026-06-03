export type PaymentMethod = "STRIPE" | "ORANGE_MONEY" | "WAVE" | "APPLE_PAY" | "GOOGLE_PAY";

export interface PaymentIntent {
  id: string;
  clientSecret: string;
  amount: number;
  currency: string;
  status: "REQUIRES_PAYMENT" | "PROCESSING" | "SUCCEEDED" | "FAILED";
}

export interface MobileMoneyPayment {
  transactionId: string;
  provider: "ORANGE_MONEY" | "WAVE";
  phone: string;
  instruction: string;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
}
