"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Search, DollarSign } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const STATUS_COLOR: Record<string, string> = {
  PENDING: "bg-warning/10 text-warning",
  PROCESSING: "bg-info/10 text-info",
  COMPLETED: "bg-success/10 text-success",
  FAILED: "bg-destructive/10 text-destructive",
};

export default function ShopPayoutsPage() {
  const { id } = useParams();
  const [search, setSearch] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["shop-payouts", id],
    queryFn: () => vendorApi.payouts({ shopId: id as string }).then((r) => r.data),
  });

  const payouts = (data?.content ?? []).filter((p) =>
    p.id.toLowerCase().includes(search.toLowerCase()) || p.shopName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Rechercher un paiement..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : payouts.length === 0 ? (
        <div className="text-center py-12 border rounded-xl bg-card">
          <DollarSign className="size-8 mx-auto text-muted-foreground" />
          <p className="text-muted-foreground mt-2">Aucun paiement pour le moment.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr><th className="text-left px-4 py-3 font-medium">ID</th><th className="text-left px-4 py-3 font-medium">Montant</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium">Date</th></tr>
            </thead>
            <tbody>
              {payouts.map((p) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium text-xs text-muted-foreground">{p.id}</td>
                  <td className="px-4 py-3">{formatCurrency(p.amount)}</td>
                  <td className="px-4 py-3"><Badge variant="outline" className={STATUS_COLOR[p.status] ?? "bg-muted"}>{p.status}</Badge></td>
                  <td className="px-4 py-3">{formatDate(p.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
