import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";
import type { Order, TrackingEvent } from "@/types/order.types";
import type { PaginatedResponse } from "@/types/api.types";

export const ordersApi = {
  list: (params?: { page?: number; size?: number; status?: string }) =>
    apiClient.get<PaginatedResponse<Order>>(API_ENDPOINTS.ORDERS.LIST, {
      params,
    }),

  create: (data: {
    addressId: string;
    shippingMethod: string;
    paymentMethod: string;
    couponCode?: string;
    notes?: string;
  }) => apiClient.post<Order>(API_ENDPOINTS.ORDERS.CREATE, data),

  detail: (id: string) => apiClient.get<Order>(API_ENDPOINTS.ORDERS.DETAIL(id)),

  cancel: (id: string, reason?: string) =>
    apiClient.post(API_ENDPOINTS.ORDERS.CANCEL(id), { reason }),

  tracking: (id: string) =>
    apiClient.get<TrackingEvent[]>(API_ENDPOINTS.ORDERS.TRACKING(id)),

  requestReturn: (data: {
    orderId: string;
    reason: string;
    description: string;
  }) => apiClient.post(API_ENDPOINTS.ORDERS.RETURNS, data),
};
