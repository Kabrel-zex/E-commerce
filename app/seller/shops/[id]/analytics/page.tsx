"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency } from "@/lib/utils/format";

export default function ShopAnalyticsPage() {
  const { id } = useParams();
  const { data } = useQuery({
    queryKey: ["shop-analytics", id],
    queryFn: () => vendorApi.analytics({ shopId: id as string }).then((r) => r.data),
  });

  const stats = data ?? { revenue: 0, orders: 0, visitors: 0, conversionRate: 0, averageOrderValue: 0, topCategories: [], shopPerformance: [] };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-xl font-semibold">Analytics</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-card border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Revenus</p>
            <TrendingUp className="size-4 text-success" />
          </div>
          <p className="text-2xl font-bold mt-2">{formatCurrency(stats.revenue)}</p>
          <p className="text-xs text-success mt-1">+12% ce mois</p>
        </div>
        <div className="rounded-xl bg-card border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Commandes</p>
            <TrendingUp className="size-4 text-success" />
          </div>
          <p className="text-2xl font-bold mt-2">{stats.orders}</p>
          <p className="text-xs text-success mt-1">+8% ce mois</p>
        </div>
        <div className="rounded-xl bg-card border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Visiteurs</p>
            <TrendingDown className="size-4 text-destructive" />
          </div>
          <p className="text-2xl font-bold mt-2">{stats.visitors}</p>
          <p className="text-xs text-destructive mt-1">-2% ce mois</p>
        </div>
        <div className="rounded-xl bg-card border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Conversion</p>
            <BarChart3 className="size-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-2">{stats.conversionRate}%</p>
          <p className="text-xs text-muted-foreground mt-1">Moyenne</p>
        </div>
      </div>
      {stats.topCategories?.length > 0 && (
        <div className="rounded-xl border bg-card p-6">
          <h3 className="font-semibold mb-4">Top catégories</h3>
          <div className="space-y-3">
            {stats.topCategories.map((c: any) => (
              <div key={c.name} className="flex items-center justify-between">
                <span className="text-sm font-medium">{c.name}</span>
                <span className="text-sm text-muted-foreground">{formatCurrency(c.revenue)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
