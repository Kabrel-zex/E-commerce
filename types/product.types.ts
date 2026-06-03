export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shopId?: string;
  shortDescription?: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: ProductImage[];
  category: Category;
  vendor: VendorSummary;
  variants: ProductVariant[];
  attributes: ProductAttribute[];
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  status: ProductStatus;
  b2bPricing?: B2BPricingTier[];
  tags: string[];
  weight?: number;
  dimensions?: { length: number; width: number; height: number };
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  position: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  attributes: { name: string; value: string }[];
  image?: ProductImage;
}

export interface ProductAttribute {
  name: string;
  value: string;
  type: "text" | "number" | "color" | "size";
}

export interface B2BPricingTier {
  minQuantity: number;
  maxQuantity?: number;
  price: number;
  discount: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  children?: Category[];
  level: number;
  productCount: number;
}

export interface VendorSummary {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  rating: number;
}

export type ProductStatus =
  | "DRAFT"
  | "PENDING_REVIEW"
  | "ACTIVE"
  | "REJECTED"
  | "ARCHIVED"
  | "OUT_OF_STOCK";

// Synchronisé avec ProductCreateRequest.java
export interface CreateProductPayload {
  title: string;
  description?: string;
  price: number;
  comparePrice?: number;
  currency?: string;
  vendorId: string;
  shopId?: string;
  categoryId: string;
  images?: string[];
  tags?: string[];
  totalStock: number;
}

export interface ProductFilters {
  categorySlug?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  vendorId?: string;
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "newest";
  query?: string;
}
