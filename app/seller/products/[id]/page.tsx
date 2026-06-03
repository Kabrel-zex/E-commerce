"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function SellerProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/seller/products" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Produit #{id}</h1></div>
        <div className="flex gap-2"><Button variant="outline" size="sm" render={<Link href={`/seller/products/${id}/edit`} />}><Edit className="size-4" aria-hidden="true" /> Modifier</Button><Button variant="outline" size="sm" className="text-destructive hover:text-destructive border-destructive hover:bg-destructive/10"><Trash2 className="size-4" aria-hidden="true" /> Supprimer</Button></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5"><Skeleton className="h-64 rounded-lg mb-4" /><div className="grid grid-cols-4 gap-2">{[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div></div>
        <div className="space-y-4">
          <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5"><h2 className="font-semibold mb-3">Informations</h2><div className="space-y-2 text-sm"><div className="flex justify-between"><span className="text-muted-foreground">Prix</span><span className="font-bold">25 000 FCFA</span></div><div className="flex justify-between"><span className="text-muted-foreground">Stock</span><span>150 unités</span></div><div className="flex justify-between"><span className="text-muted-foreground">Catégorie</span><span>Électronique</span></div><div className="flex justify-between"><span className="text-muted-foreground">Statut</span><span className="inline-flex items-center rounded-full bg-success/10 text-success text-xs font-medium px-2 py-0.5">Actif</span></div></div></div>
          <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5"><h2 className="font-semibold mb-3">Statistiques</h2><div className="grid grid-cols-3 gap-3 text-center"><div><p className="text-lg font-bold">234</p><p className="text-xs text-muted-foreground">Vues</p></div><div><p className="text-lg font-bold">45</p><p className="text-xs text-muted-foreground">Ventes</p></div><div><p className="text-lg font-bold">4.5</p><p className="text-xs text-muted-foreground">Note</p></div></div></div>
        </div>
      </div>
    </div>
  );
}
