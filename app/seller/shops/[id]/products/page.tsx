"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Package, Plus, Search, Pencil, Trash2, Eye } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function ShopProductsPage() {
  const [search, setSearch] = useState("");
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["shop-products", id],
    queryFn: () => vendorApi.productsByShop(id as string, { page: 0, size: 50 }).then((r) => r.data),
  });

  const products = (data?.content ?? []).filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Rechercher un produit..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button size="sm" render={<Link href={`/seller/shops/${id}/products/new`} />} nativeButton={false}>
          <Plus className="size-4 mr-1" /> Nouveau
        </Button>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : products.length === 0 ? (
        <div className="text-center py-12 border rounded-xl bg-card">
          <Package className="size-8 mx-auto text-muted-foreground" />
          <p className="text-muted-foreground mt-2">Aucun produit dans cette boutique.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">Produit</th><th className="text-left px-4 py-3 font-medium">Prix</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium text-right">Actions</th></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3">{formatCurrency(p.price)}</td>
                  <td className="px-4 py-3"><Badge variant="outline" className={p.status === "ACTIVE" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>{p.status}</Badge></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="size-8" render={<Link href={`/seller/shops/${id}/products/${p.id}`} />} nativeButton={false}><Eye className="size-4" /></Button>
                      <Button variant="ghost" size="icon" className="size-8" render={<Link href={`/seller/shops/${id}/products/${p.id}`} />} nativeButton={false}><Pencil className="size-4" /></Button>
                      <Button variant="ghost" size="icon" className="size-8 text-destructive"><Trash2 className="size-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
