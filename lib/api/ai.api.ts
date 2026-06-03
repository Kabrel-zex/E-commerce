import apiClient from "./client";

const AI = "/api/v1/ai";

export const aiApi = {
  recommendations: (params?: {
    productId?: string;
    userId?: string;
    limit?: number;
  }) => apiClient.get(`${AI}/recommendations`, { params }),
  chat: (data: { message: string; sessionId?: string }) =>
    apiClient.post(`${AI}/chat`, data),
  searchSuggest: (query: string) =>
    apiClient.get(`${AI}/search-suggest`, { params: { q: query } }),
  pricingSuggestions: (productId: string) =>
    apiClient.get(`${AI}/pricing/${productId}`),
  metrics: () => apiClient.get(`${AI}/metrics`),
};
