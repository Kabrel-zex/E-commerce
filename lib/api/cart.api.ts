import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";
import type { Cart } from "@/types/cart.types";

export const cartApi = {
  get: (userId: string) => apiClient.get<Cart>(API_ENDPOINTS.CART.GET(userId)),

  addItem: (data: {
    productId: string;
    variantId?: string;
    quantity: number;
  }) => apiClient.post<Cart>(API_ENDPOINTS.CART.ADD_ITEM, data),

  updateItem: (itemId: string, quantity: number) =>
    apiClient.patch<Cart>(API_ENDPOINTS.CART.UPDATE_ITEM(itemId), { quantity }),

  removeItem: (itemId: string) =>
    apiClient.delete<Cart>(API_ENDPOINTS.CART.REMOVE_ITEM(itemId)),

  clear: () => apiClient.delete(API_ENDPOINTS.CART.CLEAR),

  merge: (sessionId: string) =>
    apiClient.post<Cart>(API_ENDPOINTS.CART.MERGE, { sessionId }),
};
