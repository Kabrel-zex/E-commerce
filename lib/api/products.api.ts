import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";
import type { Product, Category, ProductFilters } from "@/types/product.types";
import type { PaginatedResponse } from "@/types/api.types";

export const productsApi = {
  list: (params?: ProductFilters & { page?: number; size?: number }) =>
    apiClient.get<PaginatedResponse<Product>>(API_ENDPOINTS.PRODUCTS.LIST, {
      params,
    }),

  detail: (slug: string) =>
    apiClient.get<Product>(API_ENDPOINTS.PRODUCTS.DETAIL(slug)),

  categories: () =>
    apiClient.get<Category[]>(API_ENDPOINTS.PRODUCTS.CATEGORIES),

  categoryProducts: (
    slug: string,
    params?: ProductFilters & { page?: number; size?: number },
  ) =>
    apiClient.get<PaginatedResponse<Product>>(
      API_ENDPOINTS.PRODUCTS.CATEGORY(slug),
      { params },
    ),
};
