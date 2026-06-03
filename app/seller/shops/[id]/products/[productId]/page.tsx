"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Pencil, Save, ArrowLeft } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function EditProductPage() {
  const router = useRouter();
  const { id, productId } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["shop-product", productId],
    queryFn: () => vendorApi.product(productId as string).then((r) => r.data),
  });

  const product = data ?? { name: "", price: 0, compareAtPrice: 0, sku: "", stock: 0, description: "", status: "DRAFT" };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="size-8" onClick={() => router.back()}><ArrowLeft className="size-5" /></Button>
        <Pencil className="size-5 text-primary" />
        <h2 className="text-xl font-semibold">Modifier le produit</h2>
        <Badge variant="outline" className="ml-auto">{product.status}</Badge>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : (
        <form className="space-y-4 rounded-xl border bg-card p-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <Label htmlFor="name">Nom</Label>
            <Input id="name" defaultValue={product.name} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Prix</Label>
              <Input id="price" type="number" defaultValue={product.price} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comparePrice">Prix barré</Label>
              <Input id="comparePrice" type="number" defaultValue={product.compareAtPrice ?? ""} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input id="sku" defaultValue={product.sku} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input id="stock" type="number" defaultValue={product.stock} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" rows={4} defaultValue={product.description} />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Button type="submit"><Save className="size-4 mr-1" /> Enregistrer</Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
          </div>
        </form>
      )}
    </div>
  );
}
