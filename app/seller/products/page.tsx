"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Eye, Edit, Trash2 } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export default function SellerProductsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["vendor-products"],
    queryFn: () => vendorApi.products({ page: 0, size: 20 }).then((r) => r.data),
  });

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Mes produits</h1>
        <Button size="sm" render={<Link href="/seller/products/new" />}><Plus className="size-4" aria-hidden="true" /> Nouveau produit</Button>
      </div>

      {/* Search + filters */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex items-center flex-1">
          <Search className="absolute left-3 size-4 text-muted-foreground/60" aria-hidden="true" />
          <Input type="text" placeholder="Rechercher un produit..." className="pl-9" />
        </div>
        <select className="flex h-9 w-auto rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
          <option value="">Tous statuts</option>
          <option value="ACTIVE">Actif</option>
          <option value="DRAFT">Brouillon</option>
          <option value="PENDING_REVIEW">En attente</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Produit</th>
                <th className="text-left px-4 py-3 font-medium">Prix</th>
                <th className="text-left px-4 py-3 font-medium">Stock</th>
                <th className="text-left px-4 py-3 font-medium">Statut</th>
                <th className="text-left px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-48" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-12" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-16" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                  </tr>
                ))
              ) : data?.content && data.content.length > 0 ? (
                data.content.map((product) => (
                  <tr key={product.id} className="hover:bg-muted/50 border-b last:border-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-muted relative overflow-hidden shrink-0">
                          <Image
                            src={product.images[0]?.url || "/images/placeholder-product.webp"}
                            alt={product.name}
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-foreground/40">{product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="font-semibold px-4 py-3">{formatCurrency(product.price, product.currency)}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${product.stock <= 5 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${product.status === "ACTIVE" ? "bg-success/10 text-success" :
                        product.status === "DRAFT" ? "bg-muted text-muted-foreground" :
                          product.status === "PENDING_REVIEW" ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"
                        }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" aria-label="Voir" render={<Link href={`/seller/products/${product.id}`} />}><Eye className="size-3" aria-hidden="true" /></Button>
                        <Button variant="ghost" size="sm" aria-label="Modifier" render={<Link href={`/seller/products/${product.id}/edit`} />}><Edit className="size-3" aria-hidden="true" /></Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" aria-label="Supprimer"><Trash2 className="size-3" aria-hidden="true" /></Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-foreground/40">
                    Aucun produit. Créez votre premier produit !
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
