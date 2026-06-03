"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Ban, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/admin/products" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Produit #{productId}</h1></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5"><Skeleton className="h-48 rounded-lg mb-4" /><h3 className="font-semibold">Smartphone X Pro</h3><p className="text-sm text-muted-foreground mt-1">Vendeur: TechPro Store</p></div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5"><h2 className="font-semibold mb-3">Détails</h2><div className="space-y-2 text-sm"><div className="flex justify-between"><span className="text-muted-foreground">Prix</span><span className="font-bold">25 000 FCFA</span></div><div className="flex justify-between"><span className="text-muted-foreground">Stock</span><span>150</span></div><div className="flex justify-between"><span className="text-muted-foreground">Ventes</span><span>45</span></div><div className="flex justify-between"><span className="text-muted-foreground">Signalements</span><span>0</span></div></div></div>
      </div>
      <div className="flex gap-3 mt-6"><Button size="sm" className="bg-success text-success-foreground hover:bg-success/90 gap-2"><CheckCircle className="size-4" aria-hidden="true" /> Approuver</Button><Button variant="outline" size="sm" className="text-warning border-warning hover:bg-warning/10 gap-2"><Flag className="size-4" aria-hidden="true" /> Signaler</Button><Button variant="outline" size="sm" className="text-destructive border-destructive hover:bg-destructive/10 gap-2"><Ban className="size-4" aria-hidden="true" /> Retirer</Button></div>
    </div>
  );
}
