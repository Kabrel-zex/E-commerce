"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function B2BOrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/b2b/orders" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Commande {orderId}</h1><span className="inline-flex items-center rounded-full bg-info/10 text-info text-xs font-medium px-2 py-0.5">En cours</span></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-4 p-5"><div className="grid grid-cols-2 gap-4 text-sm"><div><p className="text-muted-foreground">Fournisseur</p><p className="font-medium">ModeWholesale</p></div><div><p className="text-muted-foreground">Total</p><p className="font-bold text-primary">1 500 000 FCFA</p></div></div></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-4 p-5"><h2 className="font-semibold mb-3">Articles</h2>{[1, 2, 3].map((i) => (<div key={i} className="flex justify-between py-2 border-b last:border-0 text-sm"><span>Article #{i} × {i * 100}</span><span>{(i * 300000).toLocaleString()} FCFA</span></div>))}</div>
      <Button size="sm" render={<Link href={`/b2b/orders/${orderId}/approve`} />}>Valider la commande</Button>
    </div>
  );
}
