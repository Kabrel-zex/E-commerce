export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  sources?: ChatSource[];
  confidence?: number;
  timestamp: string;
}

export interface ChatSource {
  title: string;
  url: string;
  snippet: string;
}

export interface Recommendation {
  productId: string;
  productName: string;
  productSlug: string;
  image: string;
  price: number;
  currency: string;
  score: number;
  reason: string;
}

export interface FraudAlert {
  id: string;
  transactionId: string;
  orderId?: string;
  userId: string;
  userName: string;
  score: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  indicators: string[];
  decision: "PENDING" | "ALLOW" | "REVIEW" | "BLOCK";
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface PricingSuggestion {
  productId: string;
  currentPrice: number;
  suggestedPrice: number;
  confidence: number;
  reason: string;
  expectedImpact: string;
}

export interface AIMetrics {
  recoCTR: number;
  chatbotSatisfaction: number;
  fraudPrecision: number;
  pricingAccuracy: number;
  modelDrift: number;
}
