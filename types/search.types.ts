import type { Product } from "./product.types";

export interface SearchQuery {
  q: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  vendor?: string;
  inStock?: boolean;
  sort?: string;
  page?: number;
  size?: number;
}

export interface SearchResult {
  hits: Product[];
  total: number;
  facets: SearchFacets;
  query: string;
  page: number;
  totalPages: number;
}

export interface SearchFacets {
  categories: FacetItem[];
  priceRanges: PriceRange[];
  vendors: FacetItem[];
  ratings: FacetItem[];
}

export interface FacetItem {
  value: string;
  label: string;
  count: number;
}

export interface PriceRange {
  min: number;
  max: number;
  count: number;
}

export interface SearchSuggestion {
  text: string;
  type: "product" | "category" | "query";
  image?: string;
}
