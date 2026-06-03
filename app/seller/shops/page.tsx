"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Store, Plus, Search, MoreVertical, Eye, Settings,
  Package, DollarSign, Star, ArrowUpRight, Globe,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency, formatCompactNumber } from "@/lib/utils/format";
import type { ShopSummary } from "@/types/vendor.types";

const MOCK_SHOPS: ShopSummary[] = [
  { id: "s1", name: "Boutique Mode", slug: "boutique-mode", logo: undefined, status: "ACTIVE", productCount: 180, revenue: 7200000 },
  { id: "s2", name: "Tech Store", slug: "tech-store", logo: undefined, status: "ACTIVE", productCount: 95, revenue: 3800000 },
  { id: "s3", name: "Maison & Déco", slug: "maison-deco", logo: undefined, status: "PENDING_REVIEW", productCount: 45, revenue: 1400000 },
];

const STATUS_MAP: Record<string, { label: string; badge: string }> = {
  ACTIVE: { label: "Active", badge: "bg-success/10 text-success" },
  INACTIVE: { label: "Inactive", badge: "bg-muted/10 text-muted-foreground" },
  SUSPENDED: { label: "Suspendue", badge: "bg-destructive/10 text-destructive" },
  PENDING_REVIEW: { label: "En révision", badge: "bg-warning/10 text-warning" },
};

export default function SellerShopsPage() {
  const [search, setSearch] = useState("");

  const { data: shops, isLoading } = useQuery({
    queryKey: ["vendor-shops"],
    queryFn: () => vendorApi.shops().then((r) => r.data.content),
  });

  const shopList = Array.isArray(shops) ? shops : MOCK_SHOPS;
  const filtered = shopList.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = shopList.reduce((sum, s) => sum + s.revenue, 0);
  const totalProducts = shopList.reduce((sum, s) => sum + s.productCount, 0);

  return (
    <div className="max-w-7xl space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Mes boutiques</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {shopList.length} boutique{shopList.length > 1 ? "s" : ""} au total
          </p>
        </div>
        <Button size="sm" render={<Link href="/seller/shops/new" />} nativeButton={false}>
          <Plus className="size-4" aria-hidden="true" />
          Nouvelle boutique
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
          <div className="flex items-center gap-2 text-primary">
            <Store className="size-4" aria-hidden="true" />
            <span className="text-xs text-muted-foreground">Boutiques</span>
          </div>
          <p className="text-2xl font-bold mt-1">{shopList.length}</p>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
          <div className="flex items-center gap-2 text-success">
            <DollarSign className="size-4" aria-hidden="true" />
            <span className="text-xs text-muted-foreground">Revenu total</span>
          </div>
          <p className="text-2xl font-bold mt-1">{formatCurrency(totalRevenue)}</p>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
          <div className="flex items-center gap-2 text-accent">
            <Package className="size-4" aria-hidden="true" />
            <span className="text-xs text-muted-foreground">Produits</span>
          </div>
          <p className="text-2xl font-bold mt-1">{formatCompactNumber(totalProducts)}</p>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
          <div className="flex items-center gap-2 text-warning">
            <Star className="size-4" aria-hidden="true" />
            <span className="text-xs text-muted-foreground">Actives</span>
          </div>
          <p className="text-2xl font-bold mt-1">
            {shopList.filter((s) => s.status === "ACTIVE").length}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
          <Input
            type="text"
            placeholder="Rechercher une boutique..."
            className="w-full pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Shop cards grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <Skeleton className="h-4 w-32 mt-3" />
              <Skeleton className="h-3 w-24 mt-2" />
              <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5 flex flex-col items-center text-center py-12">
          <Store className="size-12 text-muted-foreground/20" aria-hidden="true" />
          <p className="font-semibold mt-3">Aucune boutique trouvée</p>
          <p className="text-sm text-muted-foreground mt-1">
            {search ? "Essayez un autre terme de recherche." : "Créez votre première boutique pour commencer."}
          </p>
          {!search && (
            <Button size="sm" className="mt-4 gap-2" render={<Link href="/seller/shops/new" />} nativeButton={false}>
              <Plus className="size-4" aria-hidden="true" /> Créer une boutique
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((shop) => {
            const st = STATUS_MAP[shop.status] ?? { label: shop.status, badge: "bg-muted/10 text-muted-foreground" };
            return (
              <div
                key={shop.id}
                className="rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md transition-shadow p-5"
              >
                {/* Top row: icon + name + menu */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary size-11 rounded-xl flex items-center justify-center shrink-0">
                      {shop.logo ? (
                        <img src={shop.logo} alt={shop.name} className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <Store className="size-5" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{shop.name}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`inline-flex items-center rounded-full text-[10px] font-medium px-1.5 py-0.5 ${st.badge}`}>{st.label}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                          <Globe className="size-3" aria-hidden="true" /> {shop.slug}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <Button variant="ghost" size="sm" className="rounded-full">
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </Button>
                    <ul className="absolute right-0 top-full mt-1 hidden group-hover:block bg-card text-card-foreground rounded-xl z-10 w-44 p-2 shadow-lg border">
                      <li><Link href={`/seller/shops/${shop.id}`} className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md"><Eye className="size-4" aria-hidden="true" /> Voir</Link></li>
                      <li><Link href={`/seller/shops/${shop.id}/settings`} className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md"><Settings className="size-4" aria-hidden="true" /> Paramètres</Link></li>
                    </ul>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Produits</p>
                    <p className="font-bold text-sm mt-0.5">{shop.productCount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Revenu</p>
                    <p className="font-bold text-sm mt-0.5">{formatCurrency(shop.revenue)}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-1"
                    render={<Link href={`/seller/shops/${shop.id}`} />} nativeButton={false}
                  >
                    Tableau de bord <ArrowUpRight className="size-3" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 gap-1"
                    render={<Link href={`/seller/products?shopId=${shop.id}`} />} nativeButton={false}
                  >
                    <Package className="size-3" aria-hidden="true" /> Produits
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
