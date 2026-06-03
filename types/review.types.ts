export interface Review {
  id: string;
  productId: string;
  productName: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  content: string;
  verified: boolean;
  helpful: number;
  status: "PUBLISHED" | "PENDING_MODERATION" | "FLAGGED" | "REJECTED";
  images?: string[];
  sellerResponse?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewAggregate {
  productId: string;
  averageRating: number;
  totalReviews: number;
  distribution: Record<number, number>;
}

export interface SellerRating {
  vendorId: string;
  averageRating: number;
  totalReviews: number;
  responseRate: number;
  avgResponseTime: string;
}
