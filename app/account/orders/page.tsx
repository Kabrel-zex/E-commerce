"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Package, Eye, ChevronDown } from "lucide-react";
import { ordersApi } from "@/lib/api/orders.api";
import { ORDER_STATUS_CONFIG } from "@/lib/constants/order-statuses";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { useState } from "react";
import type { OrderStatus } from "@/types/order.types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function OrdersPage() {
  const [statusFilter, setStatusFilter] = useState<string>("");

  const { data, isLoading } = useQuery({
    queryKey: ["orders", statusFilter],
    queryFn: () => ordersApi.list({ page: 0, size: 20, status: statusFilter || undefined }).then((r) => r.data),
  });

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Mes commandes</h1>
        <div className="relative">
          <Button variant="ghost" size="sm" className="gap-1">
            {statusFilter ? ORDER_STATUS_CONFIG[statusFilter as OrderStatus]?.label : "Toutes"}
            <ChevronDown className="size-3" aria-hidden="true" />
          </Button>
          <ul className="absolute right-0 mt-1 w-44 rounded-xl bg-card text-card-foreground border shadow-lg p-2 z-50">
            <li><button onClick={() => setStatusFilter("")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted text-sm">Toutes</button></li>
            {Object.entries(ORDER_STATUS_CONFIG).map(([key, cfg]) => (
              <li key={key}><button onClick={() => setStatusFilter(key)} className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted text-sm">{cfg.label}</button></li>
            ))}
          </ul>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
      ) : data?.content && data.content.length > 0 ? (
        <div className="space-y-4">
          {data.content.map((order) => {
            const statusCfg = ORDER_STATUS_CONFIG[order.status];
            return (
              <div key={order.id} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Package className="size-5 text-primary" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-sm font-mono">{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${statusCfg.bgColor} ${statusCfg.color}`}>
                    {statusCfg.label}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="text-sm">
                    <span className="text-muted-foreground">{order.items.length} article{order.items.length > 1 ? "s" : ""}</span>
                    <span className="font-bold ml-3">{formatCurrency(order.total, order.currency)}</span>
                  </div>
                  <Button variant="ghost" size="sm" render={<Link href={`/account/orders/${order.id}`} />}>
                    <Eye className="size-4" aria-hidden="true" /> Détails
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <Package className="size-12 text-foreground/20 mx-auto mb-4" aria-hidden="true" />
          <p className="text-muted-foreground">Aucune commande pour le moment</p>
          <Button size="sm" className="mt-4" render={<Link href="/products" />}>Découvrir les produits</Button>
        </div>
      )}
    </div>
  );
}
