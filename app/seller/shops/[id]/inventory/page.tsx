"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Search, Package, AlertTriangle, Plus, Pencil, Trash2 } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function ShopInventoryPage() {
  const { id } = useParams();
  const [search, setSearch] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["shop-inventory", id],
    queryFn: () => vendorApi.inventory(id as string).then((r) => r.data.content),
  });

  const items = data?.filter((i) =>
    i.sku.toLowerCase().includes(search.toLowerCase()) || i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Rechercher par SKU ou produit..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button size="sm"><Plus className="size-4 mr-1" /> Ajouter stock</Button>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : items?.length === 0 ? (
        <div className="text-center py-12 border rounded-xl bg-card">
          <Package className="size-8 mx-auto text-muted-foreground" />
          <p className="text-muted-foreground mt-2">Aucun article en stock.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr><th className="text-left px-4 py-3 font-medium">Produit</th><th className="text-left px-4 py-3 font-medium">SKU</th><th className="text-left px-4 py-3 font-medium">Quantité</th><th className="text-left px-4 py-3 font-medium">Alerte</th><th className="text-left px-4 py-3 font-medium text-right">Actions</th></tr>
            </thead>
            <tbody>
              {items?.map((i) => (
                <tr key={i.id} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{i.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{i.sku}</td>
                  <td className="px-4 py-3">{i.stock}</td>
                  <td className="px-4 py-3">
                    {i.stock <= i.lowStockThreshold ? (
                      <Badge variant="outline" className="bg-destructive/10 text-destructive flex items-center gap-1"><AlertTriangle className="size-3" /> Critique</Badge>
                    ) : (
                      <Badge variant="outline" className="bg-success/10 text-success">OK</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="size-8"><Pencil className="size-4" /></Button>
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
