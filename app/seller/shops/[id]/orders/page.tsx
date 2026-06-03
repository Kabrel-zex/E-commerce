"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Search, ShoppingCart } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const STATUS_COLOR: Record<string, string> = {
  PENDING: "bg-warning/10 text-warning",
  PROCESSING: "bg-info/10 text-info",
  SHIPPED: "bg-primary/10 text-primary",
  DELIVERED: "bg-success/10 text-success",
  CANCELLED: "bg-destructive/10 text-destructive",
};

export default function ShopOrdersPage() {
  const { id } = useParams();
  const [search, setSearch] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["shop-orders", id],
    queryFn: () => vendorApi.orders({ shopId: id as string, page: 0, size: 50 }).then((r) => r.data),
  });

  const orders = (data?.content ?? []).filter((o) =>
    o.orderNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Rechercher une commande..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 border rounded-xl bg-card">
          <ShoppingCart className="size-8 mx-auto text-muted-foreground" />
          <p className="text-muted-foreground mt-2">Aucune commande pour le moment.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">N° Commande</th>
                <th className="text-left px-4 py-3 font-medium">Client</th>
                <th className="text-left px-4 py-3 font-medium">Total</th>
                <th className="text-left px-4 py-3 font-medium">Statut</th>
                <th className="text-left px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{o.orderNumber}</td>
                  <td className="px-4 py-3">{o.customerName}</td>
                  <td className="px-4 py-3">{formatCurrency(o.total)}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className={STATUS_COLOR[o.status] ?? "bg-muted text-muted-foreground"}>
                      {o.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">{formatDate(o.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
