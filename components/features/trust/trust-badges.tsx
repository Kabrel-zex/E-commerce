import { ShieldCheck, RotateCcw, Truck, Lock, Award } from "lucide-react";
import { cn } from "@/lib/utils";

type TrustVariant = "success" | "neutral" | "info";

interface TrustItem {
  icon: typeof ShieldCheck;
  label: string;
  variant?: TrustVariant;
}

interface TrustBadgesProps {
  vendorVerified?: boolean;
  acceptsReturns?: boolean;
  returnDays?: number;
  deliveryDays?: number;
  securePayment?: boolean;
  topRated?: boolean;
  className?: string;
  size?: "sm" | "md";
}

const VARIANT_STYLES: Record<TrustVariant, string> = {
  success: "bg-success/10 text-success border-success/20",
  neutral: "bg-muted text-foreground border-border",
  info: "bg-primary/10 text-primary border-primary/20",
};

export function TrustBadges({
  vendorVerified,
  acceptsReturns,
  returnDays = 7,
  deliveryDays,
  securePayment,
  topRated,
  className,
  size = "md",
}: TrustBadgesProps) {
  const items: TrustItem[] = [];

  if (vendorVerified) {
    items.push({
      icon: ShieldCheck,
      label: "Vendeur vérifié ShopConnect",
      variant: "success",
    });
  }
  if (topRated) {
    items.push({ icon: Award, label: "Top vendeur", variant: "info" });
  }
  if (acceptsReturns) {
    items.push({
      icon: RotateCcw,
      label: `Retour sous ${returnDays} jours`,
      variant: "neutral",
    });
  }
  if (typeof deliveryDays === "number") {
    items.push({
      icon: Truck,
      label:
        deliveryDays === 0
          ? "Livraison aujourd'hui"
          : deliveryDays === 1
            ? "Livraison demain"
            : `Livraison en ${deliveryDays} jours`,
      variant: "neutral",
    });
  }
  if (securePayment) {
    items.push({
      icon: Lock,
      label: "Paiement sécurisé",
      variant: "neutral",
    });
  }

  if (items.length === 0) return null;

  const isSm = size === "sm";

  return (
    <ul
      className={cn("flex flex-wrap gap-2", className)}
      aria-label="Garanties ShopConnect"
    >
      {items.map((item) => (
        <li
          key={item.label}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border font-medium",
            VARIANT_STYLES[item.variant ?? "neutral"],
            isSm ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
          )}
        >
          <item.icon
            className={isSm ? "size-3" : "size-3.5"}
            aria-hidden="true"
          />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
