"use client";

import { useRouter } from "next/navigation";
import { PackagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function NewProductPage({ params }: { params: { id: string } }) {
  const router = useRouter();

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div className="flex items-center gap-2">
        <PackagePlus className="size-5 text-primary" />
        <h2 className="text-xl font-semibold">Nouveau produit</h2>
      </div>
      <form className="space-y-4 rounded-xl border bg-card p-6" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-2">
          <Label htmlFor="name">Nom du produit</Label>
          <Input id="name" placeholder="Ex: T-shirt premium" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="price">Prix</Label>
            <Input id="price" type="number" placeholder="0" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="comparePrice">Prix barré</Label>
            <Input id="comparePrice" type="number" placeholder="0" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="sku">SKU</Label>
            <Input id="sku" placeholder="SKU-001" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantité initiale</Label>
            <Input id="quantity" type="number" placeholder="0" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" rows={4} placeholder="Décrivez votre produit..." />
        </div>
        <div className="flex items-center gap-3 pt-2">
          <Button type="submit">Créer le produit</Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
        </div>
      </form>
    </div>
  );
}
