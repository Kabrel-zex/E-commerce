import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  icon: LucideIcon;
  iconColor?: string;
}

export function StatCard({ label, value, change, positive, icon: Icon, iconColor = "text-primary" }: StatCardProps) {
  return (
    <div className="rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md transition-shadow p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="size-10 rounded-xl bg-muted flex items-center justify-center">
          <Icon className={cn("size-5", iconColor)} aria-hidden="true" />
        </div>
      </div>
      {change && (
        <div className="flex items-center gap-1 mt-2">
          {positive ? (
            <TrendingUp className="size-3.5 text-success" aria-hidden="true" />
          ) : (
            <TrendingDown className="size-3.5 text-destructive" aria-hidden="true" />
          )}
          <span className={cn("text-xs font-medium", positive ? "text-success" : "text-destructive")}>
            {change}
          </span>
          <span className="text-xs text-muted-foreground ml-1">vs mois dernier</span>
        </div>
      )}
    </div>
  );
}
