import {
  Clock,
  CheckCircle2,
  Package,
  Truck,
  Home,
  XCircle,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

interface OrderStatusConfig {
  label: string;
  variant: "warning" | "success" | "info" | "danger" | "neutral";
  icon: LucideIcon;
}

const ORDER_STATUS_CONFIG: Record<OrderStatus, OrderStatusConfig> = {
  PENDING: { label: "En attente de paiement", variant: "warning", icon: Clock },
  PAID: { label: "Payée", variant: "success", icon: CheckCircle2 },
  PROCESSING: { label: "En préparation", variant: "info", icon: Package },
  SHIPPED: { label: "Expédiée", variant: "info", icon: Truck },
  DELIVERED: { label: "Livrée", variant: "success", icon: Home },
  CANCELLED: { label: "Annulée", variant: "danger", icon: XCircle },
  REFUNDED: { label: "Remboursée", variant: "neutral", icon: RotateCcw },
};

const VARIANT_STYLES: Record<OrderStatusConfig["variant"], string> = {
  warning: "bg-warning/10 text-warning border-warning/20",
  success: "bg-success/10 text-success border-success/20",
  info: "bg-primary/10 text-primary border-primary/20",
  danger: "bg-danger/10 text-danger border-danger/20",
  neutral: "bg-muted text-muted-foreground border-border",
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
  className?: string;
  showIcon?: boolean;
}

export function OrderStatusBadge({
  status,
  className,
  showIcon = true,
}: OrderStatusBadgeProps) {
  const config = ORDER_STATUS_CONFIG[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium",
        VARIANT_STYLES[config.variant],
        className,
      )}
    >
      {showIcon && <Icon className="size-3" aria-hidden="true" />}
      <span>{config.label}</span>
    </span>
  );
}

export { ORDER_STATUS_CONFIG };
