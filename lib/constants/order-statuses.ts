import type { OrderStatus } from "@/types/order.types";

export const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; color: string; bgColor: string }
> = {
  PENDING: { label: "En attente", color: "text-yellow-700", bgColor: "bg-yellow-100" },
  CONFIRMED: { label: "Confirmée", color: "text-blue-700", bgColor: "bg-blue-100" },
  PROCESSING: { label: "En préparation", color: "text-indigo-700", bgColor: "bg-indigo-100" },
  SHIPPED: { label: "Expédiée", color: "text-purple-700", bgColor: "bg-purple-100" },
  IN_TRANSIT: { label: "En transit", color: "text-cyan-700", bgColor: "bg-cyan-100" },
  DELIVERED: { label: "Livrée", color: "text-green-700", bgColor: "bg-green-100" },
  CANCELLED: { label: "Annulée", color: "text-red-700", bgColor: "bg-red-100" },
  RETURNED: { label: "Retournée", color: "text-orange-700", bgColor: "bg-orange-100" },
  REFUNDED: { label: "Remboursée", color: "text-gray-700", bgColor: "bg-gray-100" },
};
