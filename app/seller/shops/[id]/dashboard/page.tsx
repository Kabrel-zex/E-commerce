"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { DollarSign, Package, ShoppingCart, TrendingUp, TrendingDown } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency } from "@/lib/utils/format";

export default function ShopDashboardPage() {
  const { id } = useParams();
  const { data } = useQuery({
    queryKey: ["shop-dashboard", id],
    queryFn: () => vendorApi.shop(id as string).then((r) => r.data),
  });

  const shop = data ?? { name: "Boutique", productCount: 0, orderCount: 0, revenue: 0, rating: 0, reviewCount: 0 };

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">{shop.name}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-card border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Revenus</p>
            <DollarSign className="size-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-2">{formatCurrency(shop.revenue)}</p>
          <p className="text-xs text-success flex items-center gap-1 mt-1"><TrendingUp className="size-3" /> +12%</p>
        </div>
        <div className="rounded-xl bg-card border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Commandes</p>
            <ShoppingCart className="size-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-2">{shop.orderCount}</p>
          <p className="text-xs text-success flex items-center gap-1 mt-1"><TrendingUp className="size-3" /> +8%</p>
        </div>
        <div className="rounded-xl bg-card border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Produits</p>
            <Package className="size-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-2">{shop.productCount}</p>
          <p className="text-xs text-muted-foreground mt-1">Actifs</p>
        </div>
        <div className="rounded-xl bg-card border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Note</p>
            <TrendingDown className="size-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-2">{shop.rating}/5</p>
          <p className="text-xs text-muted-foreground mt-1">{shop.reviewCount} avis</p>
        </div>
      </div>
    </div>
  );
}
