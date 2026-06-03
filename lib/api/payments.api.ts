import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";

export const paymentsApi = {
  createIntent: (data: { orderId: string; method: string; amount: number }) =>
    apiClient.post(API_ENDPOINTS.PAYMENTS.CREATE_INTENT, data),
  confirmMobileMoney: (data: { transactionId: string; otp: string }) =>
    apiClient.post(API_ENDPOINTS.PAYMENTS.MOBILE_MONEY, data),
  getShippingRates: (data: unknown) =>
    apiClient.post(API_ENDPOINTS.PAYMENTS.SHIPPING_RATES, data),
};
