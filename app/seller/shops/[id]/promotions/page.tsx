"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Tag, Plus, Pencil, Trash2 } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useParams } from "next/navigation";

export default function ShopPromotionsPage() {
  const [search, setSearch] = useState("");
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["shop-promotions", id],
    queryFn: () => vendorApi.promotions(id as string).then((r) => r.data),
  });

  const promotions = (data ?? []).filter((p) =>
    p.code.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
  );

  const now = new Date();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Rechercher une promotion..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button size="sm"><Plus className="size-4 mr-1" /> Nouvelle promo</Button>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : promotions.length === 0 ? (
        <div className="text-center py-12 border rounded-xl bg-card">
          <Tag className="size-8 mx-auto text-muted-foreground" />
          <p className="text-muted-foreground mt-2">Aucune promotion active.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr><th className="text-left px-4 py-3 font-medium">Code</th><th className="text-left px-4 py-3 font-medium">Réduction</th><th className="text-left px-4 py-3 font-medium">Période</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium text-right">Actions</th></tr>
            </thead>
            <tbody>
              {promotions.map((p) => {
                const isActive = new Date(p.startDate) <= now && new Date(p.endDate) >= now;
                return (
                  <tr key={p.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">{p.code}</td>
                    <td className="px-4 py-3">{p.discountType === "PERCENTAGE" ? `${p.discountValue}%` : formatCurrency(p.discountValue)}</td>
                    <td className="px-4 py-3 text-xs">{formatDate(p.startDate)} → {formatDate(p.endDate)}</td>
                    <td className="px-4 py-3"><Badge variant="outline" className={isActive ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}>{isActive ? "Active" : "Inactive"}</Badge></td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="size-8"><Pencil className="size-4" /></Button>
                        <Button variant="ghost" size="icon" className="size-8 text-destructive"><Trash2 className="size-4" /></Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
