import { defaultType } from "../../types/vendor.types";
import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";
import type {
  VendorProfile,
  VendorDashboard,
  VendorOrder,
  Payout,
  VendorAnalytics,
  Shop,
  ShopSummary,
  ShopMember,
  InventoryItem,
  Promotion,
  CreateVendorRequest,
  UpdateVendorRequest,
  CreateShopRequest,
  UpdateShopRequest,
} from "@/types/vendor.types";
import type { Product, CreateProductPayload } from "@/types/product.types";
import type { Review } from "@/types/review.types";
import type { PaginatedResponse } from "@/types/api.types";

export const vendorApi = {
  // ── Registration & Profile ──────────────────────────────────────────────────
  register: (data: CreateVendorRequest) =>
    apiClient.post<VendorProfile>(API_ENDPOINTS.VENDOR.REGISTER, data),

  registerWithAccount: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
    name?: string;
    description?: string;
  }) => apiClient.post("/api/v1/vendors/register", data),

  getPublicProfile: (vendorId: string) =>
    apiClient.get<VendorProfile>(API_ENDPOINTS.VENDOR.PUBLIC_PROFILE(vendorId)),

  getProfileByUser: (userId: string) =>
    apiClient.get<VendorProfile>(API_ENDPOINTS.VENDOR.BY_USER(userId)),

  // ── Settings (vendor self-service) ──────────────────────────────────────────
  getSettings: () =>
    apiClient.get<VendorProfile>(API_ENDPOINTS.VENDOR.SETTINGS),

  updateSettings: (data: UpdateVendorRequest) =>
    apiClient.patch<VendorProfile>(API_ENDPOINTS.VENDOR.SETTINGS, data),

  // ── Dashboard ───────────────────────────────────────────────────────────────
  dashboard: (shopId?: string) =>
    apiClient.get<VendorDashboard>(
      shopId
        ? API_ENDPOINTS.VENDOR.SHOP_DASHBOARD(shopId)
        : API_ENDPOINTS.VENDOR.DASHBOARD,
    ),

  // ── Products ────────────────────────────────────────────────────────────────
  products: (params?: {
    page?: number;
    size?: number;
    status?: string;
    shopId?: string;
  }) =>
    apiClient.get<PaginatedResponse<Product>>(API_ENDPOINTS.VENDOR.PRODUCTS, {
      params,
    }),

  createProduct: (data: FormData) =>
    apiClient.post<Product>(API_ENDPOINTS.VENDOR.PRODUCTS, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  /** JSON variant – sends the product to product-service directly. */
  createProductJson: (data: CreateProductPayload) =>
    apiClient.post<Product>(API_ENDPOINTS.PRODUCTS.CREATE, data),

  productsByShop: (shopId: string, params?: { page?: number; size?: number }) =>
    apiClient.get<PaginatedResponse<Product>>(
      API_ENDPOINTS.PRODUCTS.BY_SHOP(shopId),
      { params },
    ),

  product: (id: string) =>
    apiClient.get<Product>(API_ENDPOINTS.VENDOR.PRODUCT(id)),

  updateProduct: (id: string, data: FormData) =>
    apiClient.put<Product>(API_ENDPOINTS.VENDOR.PRODUCT(id), data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  deleteProduct: (id: string) =>
    apiClient.delete(API_ENDPOINTS.VENDOR.PRODUCT(id)),

  // ── Orders ──────────────────────────────────────────────────────────────────
  orders: (params?: {
    page?: number;
    size?: number;
    status?: string;
    shopId?: string;
  }) =>
    apiClient.get<PaginatedResponse<VendorOrder>>(API_ENDPOINTS.VENDOR.ORDERS, {
      params,
    }),

  shipOrder: (id: string, data: { trackingNumber: string; carrier: string }) =>
    apiClient.post(API_ENDPOINTS.VENDOR.SHIP_ORDER(id), data),

  updateOrderStatus: (id: string, status: string) =>
    apiClient.patch(API_ENDPOINTS.VENDOR.UPDATE_ORDER_STATUS(id), { status }),

  topProducts: () =>
    apiClient.get<VendorDashboard>(API_ENDPOINTS.VENDOR.TOP_PRODUCTS),

  // ── Analytics ───────────────────────────────────────────────────────────────
  analytics: (params?: { period?: string; shopId?: string }) =>
    apiClient.get<VendorAnalytics>(API_ENDPOINTS.VENDOR.ANALYTICS, { params }),

  // ── Payouts ─────────────────────────────────────────────────────────────────
  payouts: (params?: { page?: number; size?: number; shopId?: string }) =>
    apiClient.get<PaginatedResponse<Payout>>(API_ENDPOINTS.VENDOR.PAYOUTS, {
      params,
    }),

  // ── Members ─────────────────────────────────────────────────────────────────
  members: (shopId: string) =>
    apiClient.get<defaultType<ShopMember[]>>(
      API_ENDPOINTS.VENDOR.SHOP(shopId) + "/members",
    ),

  // ── Inventory ───────────────────────────────────────────────────────────────
  inventory: (shopId: string) =>
    apiClient.get<defaultType<InventoryItem[]>>(
      API_ENDPOINTS.VENDOR.INVENTORY,
      {
        params: { shopId },
      },
    ),

  // ── Reviews ─────────────────────────────────────────────────────────────────
  reviews: (shopId: string) =>
    apiClient.get<defaultType<Review[]>>(
      API_ENDPOINTS.VENDOR.SHOP(shopId) + "/reviews",
    ),

  // ── Promotions ──────────────────────────────────────────────────────────────
  promotions: (shopId: string) =>
    apiClient.get<defaultType<Promotion[]>>(API_ENDPOINTS.VENDOR.PROMOTIONS, {
      params: { shopId },
    }),

  // ── Export ──────────────────────────────────────────────────────────────────
  exportCSV: (data: { from: string; to: string }) =>
    apiClient.post(API_ENDPOINTS.VENDOR.EXPORT, data, {
      responseType: "blob",
    }),

  // ── Shops (Boutiques) ─────────────────────────────────────────────────────
  shops: () => apiClient.get<defaultType<Shop[]>>(API_ENDPOINTS.VENDOR.SHOPS),

  shop: (id: string) => apiClient.get<Shop>(API_ENDPOINTS.VENDOR.SHOP(id)),

  createShop: (data: CreateShopRequest) =>
    apiClient.post<Shop>(API_ENDPOINTS.VENDOR.SHOPS, data),

  updateShop: (id: string, data: UpdateShopRequest) =>
    apiClient.patch<Shop>(API_ENDPOINTS.VENDOR.SHOP(id), data),

  deleteShop: (id: string) => apiClient.delete(API_ENDPOINTS.VENDOR.SHOP(id)),
};
