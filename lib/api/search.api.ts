import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";
import type { SearchQuery, SearchResult, SearchSuggestion } from "@/types/search.types";

export const searchApi = {
  search: (params: SearchQuery) =>
    apiClient.get<SearchResult>(API_ENDPOINTS.SEARCH.QUERY, { params }),

  suggest: (q: string) =>
    apiClient.get<SearchSuggestion[]>(API_ENDPOINTS.SEARCH.SUGGEST, {
      params: { q },
    }),
};
