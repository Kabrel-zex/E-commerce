import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";

export const shippingApi = {
  rates: (data: {
    addressId: string;
    items: { productId: string; quantity: number }[];
  }) => apiClient.post(API_ENDPOINTS.PAYMENTS.SHIPPING_RATES, data),
  tracking: (orderId: string) =>
    apiClient.get(API_ENDPOINTS.ORDERS.TRACKING(orderId)),
  carriers: () => apiClient.get("/api/v1/delivery/carriers"),
};
