"use client";

import { useQuery } from "@tanstack/react-query";
import { Package, Eye, Truck } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { ORDER_STATUS_CONFIG } from "@/lib/constants/order-statuses";
import type { OrderStatus } from "@/types/order.types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function SellerOrdersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["vendor-orders"],
    queryFn: () => vendorApi.orders({ page: 0, size: 20 }).then((r) => r.data),
  });

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl font-bold mb-6">Commandes reçues</h1>

      <div className="rounded-xl bg-card text-card-foreground border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Commande</th>
                <th className="text-left px-4 py-3 font-medium">Client</th>
                <th className="text-left px-4 py-3 font-medium">Date</th>
                <th className="text-left px-4 py-3 font-medium">Total</th>
                <th className="text-left px-4 py-3 font-medium">Statut</th>
                <th className="text-left px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
                    ))}
                  </tr>
                ))
              ) : data?.content && data.content.length > 0 ? (
                data.content.map((order) => {
                  const statusCfg = ORDER_STATUS_CONFIG[order.status as OrderStatus] || { label: order.status, color: "", bgColor: "bg-muted/10 text-muted-foreground" };
                  return (
                    <tr key={order.id} className="hover:bg-muted/50 border-b last:border-0">
                      <td className="font-mono text-sm font-medium px-4 py-3">{order.orderNumber}</td>
                      <td className="px-4 py-3">{order.customerName}</td>
                      <td className="text-sm text-muted-foreground px-4 py-3">{formatDate(order.createdAt)}</td>
                      <td className="font-semibold px-4 py-3">{formatCurrency(order.total)}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${statusCfg.bgColor} ${statusCfg.color}`}>
                          {statusCfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" aria-label="Voir"><Eye className="size-3" aria-hidden="true" /></Button>
                          <Button variant="ghost" size="sm" aria-label="Expédier"><Truck className="size-3" aria-hidden="true" /></Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-foreground/40">
                    <Package className="size-8 mx-auto mb-2 opacity-30" aria-hidden="true" />
                    Aucune commande reçue
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
