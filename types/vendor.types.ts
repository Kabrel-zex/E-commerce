// ── Shop (Boutique privée) ──────────────────────────────────────────────────
export type ShopStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED" | "PENDING_REVIEW";

export interface Shop {
  id: string;
  vendorId: string;
  name: string;
  slug: string;
  logo?: string;
  banner?: string;
  description: string;
  status: ShopStatus;
  domain?: string;
  theme?: ShopTheme;
  email?: string;
  phone?: string;
  productCount: number;
  orderCount: number;
  revenue: number;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface defaultType<T> {
  content: T;
  page: number;
  size: number;
  totalElements: number;
  first: boolean;
  last: boolean;
}

export interface ShopTheme {
  primaryColor: string;
  accentColor: string;
  layout: "grid" | "list" | "carousel";
}

export interface ShopSummary {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  status: ShopStatus;
  productCount: number;
  revenue: number;
}

// ── Vendor ──────────────────────────────────────────────────────────────────
export type VendorStatus = "PENDING" | "ACTIVE" | "SUSPENDED" | "REJECTED";

export interface VendorProfile {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  banner?: string;
  description: string;
  email: string;
  phone?: string;
  status: VendorStatus;
  rating: number;
  reviewCount: number;
  productCount: number;
  shopCount: number;
  shops: ShopSummary[];
  kycStatus: "PENDING" | "APPROVED" | "REJECTED";
  stripeConnected: boolean;
  payoutMethod?: string;
  commissionRate?: number;
  createdAt: string;
}

export interface CreateVendorRequest {
  userId: string;
  name: string;
  description?: string;
  logo?: string;
  banner?: string;
  email?: string;
  phone?: string;
  payoutMethod?: string;
  payoutReference?: string;
  bankName?: string;
  bankAccount?: string;
}

export interface UpdateVendorRequest {
  name?: string;
  description?: string;
  logo?: string;
  banner?: string;
  email?: string;
  phone?: string;
  payoutMethod?: string;
  payoutReference?: string;
  bankName?: string;
  bankAccount?: string;
}

export interface CreateShopRequest {
  name: string;
  description?: string;
  logo?: string;
  banner?: string;
  domain?: string;
  theme?: ShopTheme;
}

export interface UpdateShopRequest {
  name?: string;
  description?: string;
  logo?: string;
  banner?: string;
  domain?: string;
  status?: ShopStatus;
  theme?: ShopTheme;
}

export interface VendorDashboard {
  totalRevenue: number;
  pendingPayout: number;
  totalOrders: number;
  totalProducts: number;
  conversionRate: number;
  revenueChange: number;
  ordersChange: number;
  revenueChart: { date: string; revenue: number; orders: number }[];
  orderStatusBreakdown: { status: string; count: number }[];
  topProducts: TopProduct[];
  recentOrders: VendorOrder[];
  shops: ShopSummary[];
  trafficSources: { source: string; visits: number; percentage: number }[];
}

export interface TopProduct {
  id: string;
  name: string;
  image: string;
  sales: number;
  revenue: number;
  stock: number;
  shopName?: string;
}

export interface VendorOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  total: number;
  status: string;
  items: number;
  shopName?: string;
  createdAt: string;
}

export interface Payout {
  id: string;
  amount: number;
  currency: string;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
  method: string;
  shopId?: string;
  shopName?: string;
  createdAt: string;
  completedAt?: string;
}

export interface VendorAnalytics {
  period: string;
  revenue: number;
  orders: number;
  visitors: number;
  conversionRate: number;
  averageOrderValue: number;
  topCategories: { name: string; revenue: number }[];
  shopPerformance: {
    shopId: string;
    shopName: string;
    revenue: number;
    orders: number;
    conversionRate: number;
  }[];
}

// ── Shop Members ────────────────────────────────────────────────────────────
export interface ShopMember {
  id: string;
  name: string;
  email: string;
  role: "OWNER" | "MANAGER" | "STAFF";
  shopId: string;
  status: "ACTIVE" | "INVITED" | "DISABLED";
  createdAt: string;
}

// ── Inventory ─────────────────────────────────────────────────────────────────
export interface InventoryItem {
  id: string;
  shopId: string;
  name: string;
  sku: string;
  stock: number;
  lowStockThreshold: number;
  updatedAt: string;
}

// ── Promotion ─────────────────────────────────────────────────────────────────
export interface Promotion {
  id: string;
  code: string;
  description: string;
  discountType: "PERCENTAGE" | "FIXED_AMOUNT";
  discountValue: number;
  startDate: string;
  endDate: string;
  usageLimit: number;
  usageCount: number;
  shopId: string;
  status: "ACTIVE" | "INACTIVE" | "EXPIRED";
  createdAt: string;
}

// ── Settings (combined profile + payout) ────────────────────────────────────
export interface VendorSettings {
  profile: VendorProfile;
  payoutMethod?: string;
  payoutReference?: string;
  bankName?: string;
  bankAccount?: string;
}
