import apiClient from "./client";

const B2B = "/api/v1/b2b";

export const b2bApi = {
  dashboard: () => apiClient.get(`${B2B}/dashboard`),
  catalog: (params?: Record<string, unknown>) =>
    apiClient.get(`${B2B}/catalog`, { params }),
  privateCatalog: () => apiClient.get(`${B2B}/catalog/private`),

  // Quotes
  quotes: (params?: Record<string, unknown>) =>
    apiClient.get(`${B2B}/quotes`, { params }),
  quoteDetail: (id: string) => apiClient.get(`${B2B}/quotes/${id}`),
  createQuote: (data: unknown) => apiClient.post(`${B2B}/quotes`, data),
  counterQuote: (id: string, data: unknown) =>
    apiClient.post(`${B2B}/quotes/${id}/counter`, data),
  acceptQuote: (id: string) => apiClient.post(`${B2B}/quotes/${id}/accept`),

  // Orders
  orders: (params?: Record<string, unknown>) =>
    apiClient.get(`${B2B}/orders`, { params }),
  orderDetail: (id: string) => apiClient.get(`${B2B}/orders/${id}`),
  createOrder: (data: unknown) => apiClient.post(`${B2B}/orders`, data),
  approveOrder: (id: string) => apiClient.post(`${B2B}/orders/${id}/approve`),

  // Invoices
  invoices: (params?: Record<string, unknown>) =>
    apiClient.get(`${B2B}/invoices`, { params }),
  invoiceDetail: (id: string) => apiClient.get(`${B2B}/invoices/${id}`),
  downloadInvoice: (id: string) =>
    apiClient.get(`${B2B}/invoices/${id}/download`, { responseType: "blob" }),

  // Credit
  credit: () => apiClient.get(`${B2B}/credit`),

  // Team
  team: () => apiClient.get(`${B2B}/team`),
  inviteMember: (data: unknown) => apiClient.post(`${B2B}/team/invite`, data),
  updateMember: (id: string, data: unknown) =>
    apiClient.patch(`${B2B}/team/${id}`, data),
  removeMember: (id: string) => apiClient.delete(`${B2B}/team/${id}`),

  // Recurring orders
  recurringOrders: () => apiClient.get(`${B2B}/recurring-orders`),
  createRecurringOrder: (data: unknown) =>
    apiClient.post(`${B2B}/recurring-orders`, data),

  // Company registration
  registerCompany: (data: unknown) => apiClient.post(`${B2B}/companies`, data),

  registerWithAccount: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
    companyName: string;
    siret: string;
    iban?: string;
    address?: string;
    city?: string;
    postalCode?: string;
    country?: string;
  }) => apiClient.post(`${B2B}/register`, data),
};
