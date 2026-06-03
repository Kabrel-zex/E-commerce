export interface Company {
  id: string;
  name: string;
  siret: string;
  siren: string;
  vatNumber?: string;
  iban: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  industry?: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";
  creditLimit: number;
  creditUsed: number;
  createdAt: string;
  updatedAt: string;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  companyId: string;
  companyName: string;
  vendorId: string;
  vendorName: string;
  items: QuoteItem[];
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
  status: QuoteStatus;
  validUntil: string;
  counterCount: number;
  maxCounters: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type QuoteStatus = "DRAFT" | "SUBMITTED" | "COUNTERED" | "ACCEPTED" | "REJECTED" | "EXPIRED";

export interface QuoteItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  tierPrice?: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  companyId: string;
  companyName: string;
  amount: number;
  tax: number;
  total: number;
  currency: string;
  status: InvoiceStatus;
  dueDate: string;
  paidAt?: string;
  pdfUrl?: string;
  xmlUrl?: string;
  createdAt: string;
}

export type InvoiceStatus = "PENDING" | "PAID" | "OVERDUE" | "CANCELLED";

export interface TeamMember {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "ADMIN" | "BUYER" | "VIEWER";
  approvalThreshold?: number;
  joinedAt: string;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  companyId: string;
  items: QuoteItem[];
  total: number;
  currency: string;
  status: string;
  requiresApproval: boolean;
  approvedBy?: string;
  createdAt: string;
}

export interface RecurringOrder {
  id: string;
  name: string;
  frequency: "WEEKLY" | "BIWEEKLY" | "MONTHLY";
  items: QuoteItem[];
  nextExecutionDate: string;
  active: boolean;
  createdAt: string;
}
