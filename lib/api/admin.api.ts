import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";
import type { User } from "@/types/auth.types";
import type { Product } from "@/types/product.types";
import type { Order } from "@/types/order.types";
import type { VendorProfile } from "@/types/vendor.types";
import type { PaginatedResponse } from "@/types/api.types";

export const adminApi = {
  users: (params?: {
    page?: number;
    size?: number;
    role?: string;
    status?: string;
  }) =>
    apiClient.get<PaginatedResponse<User>>(API_ENDPOINTS.ADMIN.USERS, {
      params,
    }),

  user: (id: string) => apiClient.get<User>(API_ENDPOINTS.ADMIN.USER(id)),

  updateUser: (id: string, data: Partial<User>) =>
    apiClient.patch<User>(API_ENDPOINTS.ADMIN.USER(id), data),

  vendors: (params?: {
    page?: number;
    size?: number;
    status?: string;
    kycStatus?: string;
  }) =>
    apiClient.get<PaginatedResponse<VendorProfile>>(
      API_ENDPOINTS.ADMIN.VENDORS,
      { params },
    ),

  approveKyc: (vendorId: string) =>
    apiClient.post(API_ENDPOINTS.ADMIN.VENDOR_KYC(vendorId), {
      action: "APPROVE",
    }),

  rejectKyc: (vendorId: string, reason: string) =>
    apiClient.post(API_ENDPOINTS.ADMIN.VENDOR_KYC(vendorId), {
      action: "REJECT",
      reason,
    }),

  products: (params?: { page?: number; size?: number; status?: string }) =>
    apiClient.get<PaginatedResponse<Product>>(API_ENDPOINTS.ADMIN.PRODUCTS, {
      params,
    }),

  moderateProduct: (
    id: string,
    action: "APPROVE" | "REJECT",
    reason?: string,
  ) =>
    apiClient.post(API_ENDPOINTS.ADMIN.MODERATE_PRODUCT(id), {
      action,
      reason,
    }),

  orders: (params?: { page?: number; size?: number; status?: string }) =>
    apiClient.get<PaginatedResponse<Order>>(API_ENDPOINTS.ADMIN.ORDERS, {
      params,
    }),

  analytics: () => apiClient.get(API_ENDPOINTS.ADMIN.ANALYTICS),

  settings: () => apiClient.get(API_ENDPOINTS.ADMIN.SETTINGS),

  updateSettings: (data: Record<string, unknown>) =>
    apiClient.patch(API_ENDPOINTS.ADMIN.SETTINGS, data),
};
