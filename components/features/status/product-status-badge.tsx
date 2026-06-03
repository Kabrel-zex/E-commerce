import {
  FileEdit,
  Clock,
  CheckCircle2,
  XCircle,
  Archive,
  PackageX,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ProductStatus =
  | "DRAFT"
  | "PENDING_REVIEW"
  | "ACTIVE"
  | "PUBLISHED"
  | "REJECTED"
  | "ARCHIVED"
  | "OUT_OF_STOCK";

interface ProductStatusConfig {
  label: string;
  variant: "warning" | "success" | "danger" | "neutral";
  icon: LucideIcon;
}

const PRODUCT_STATUS_CONFIG: Record<ProductStatus, ProductStatusConfig> = {
  DRAFT: { label: "Brouillon", variant: "neutral", icon: FileEdit },
  PENDING_REVIEW: { label: "En attente", variant: "warning", icon: Clock },
  ACTIVE: { label: "Publié", variant: "success", icon: CheckCircle2 },
  PUBLISHED: { label: "Publié", variant: "success", icon: CheckCircle2 },
  REJECTED: { label: "Refusé", variant: "danger", icon: XCircle },
  ARCHIVED: { label: "Archivé", variant: "neutral", icon: Archive },
  OUT_OF_STOCK: { label: "Rupture de stock", variant: "warning", icon: PackageX },
};

const VARIANT_STYLES: Record<ProductStatusConfig["variant"], string> = {
  warning: "bg-warning/10 text-warning border-warning/20",
  success: "bg-success/10 text-success border-success/20",
  danger: "bg-danger/10 text-danger border-danger/20",
  neutral: "bg-muted text-muted-foreground border-border",
};

interface ProductStatusBadgeProps {
  status: ProductStatus;
  className?: string;
  showIcon?: boolean;
}

export function ProductStatusBadge({
  status,
  className,
  showIcon = true,
}: ProductStatusBadgeProps) {
  const config = PRODUCT_STATUS_CONFIG[status];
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

export { PRODUCT_STATUS_CONFIG };
