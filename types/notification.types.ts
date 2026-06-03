export type NotificationType =
  | "ORDER_CONFIRMED"
  | "ORDER_SHIPPED"
  | "ORDER_DELIVERED"
  | "PAYMENT_RECEIVED"
  | "REVIEW_RECEIVED"
  | "STOCK_LOW"
  | "KYC_APPROVED"
  | "KYC_REJECTED"
  | "PROMOTION"
  | "SYSTEM";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt: string;
}
