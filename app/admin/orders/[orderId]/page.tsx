"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminOrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/admin/orders" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Commande {orderId}</h1></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-4 p-5"><div className="grid grid-cols-2 gap-4 text-sm"><div><p className="text-muted-foreground">Client</p><p className="font-medium">Aminata D.</p></div><div><p className="text-muted-foreground">Total</p><p className="font-bold text-primary">32 500 FCFA</p></div><div><p className="text-muted-foreground">Paiement</p><p>Orange Money</p></div><div><p className="text-muted-foreground">Statut</p><span className="inline-flex items-center rounded-full bg-info/10 text-info text-xs font-medium px-2 py-0.5">En cours</span></div></div></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-4 p-5"><h2 className="font-semibold mb-3">Articles</h2>{[1, 2].map(i => (<div key={i} className="flex justify-between py-2 border-b last:border-0 text-sm"><span>Produit #{i} × {i}</span><span>{(i * 15000).toLocaleString()} FCFA</span></div>))}</div>
      <div className="flex gap-3"><select className="flex h-8 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Changer le statut</option><option>En préparation</option><option>Expédiée</option><option>Livrée</option><option>Annulée</option></select><Button size="sm"><RefreshCw className="size-4" aria-hidden="true" /> Mettre à jour</Button></div>
    </div>
  );
}
