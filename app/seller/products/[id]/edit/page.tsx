"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function EditSellerProductPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href={`/seller/products/${id}`} />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Modifier produit #{id}</h1></div>
      <form className="space-y-4">
        <div className="space-y-1"><Label>Nom du produit</Label><Input type="text" defaultValue="Produit exemple" /></div>
        <div className="space-y-1"><Label>Description</Label><textarea className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={4} defaultValue="Description du produit..." /></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1"><Label>Prix (FCFA)</Label><Input type="number" defaultValue={25000} /></div>
          <div className="space-y-1"><Label>Stock</Label><Input type="number" defaultValue={150} /></div>
        </div>
        <div className="space-y-1"><Label>Catégorie</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Électronique</option><option>Mode</option><option>Maison</option></select></div>
        <div className="flex justify-end gap-3"><Button variant="ghost" render={<Link href={`/seller/products/${id}`} />}>Annuler</Button><Button type="submit"><Save className="size-4" aria-hidden="true" /> Enregistrer</Button></div>
      </form>
    </div>
  );
}
