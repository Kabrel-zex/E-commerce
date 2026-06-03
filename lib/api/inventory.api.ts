import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";

export const inventoryApi = {
  list: (params?: { page?: number; size?: number }) =>
    apiClient.get(API_ENDPOINTS.VENDOR.INVENTORY, { params }),
  updateStock: (productId: string, stock: number) =>
    apiClient.patch(`${API_ENDPOINTS.VENDOR.INVENTORY}/${productId}/stock`, {
      stock,
    }),
  alerts: (params?: { page?: number; size?: number }) =>
    apiClient.get(`${API_ENDPOINTS.VENDOR.INVENTORY}/alerts`, { params }),
};
