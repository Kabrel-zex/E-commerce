"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function QuoteDetailPage() {
  const { quoteId } = useParams<{ quoteId: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/b2b/quotes" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Devis {quoteId}</h1><span className="inline-flex items-center rounded-full bg-info/10 text-info text-xs font-medium px-2 py-0.5">Soumis</span></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <div className="grid grid-cols-2 gap-4 text-sm"><div><p className="text-muted-foreground">Fournisseur</p><p className="font-medium">TechSupply</p></div><div><p className="text-muted-foreground">Date</p><p className="font-medium">20/04/2025</p></div><div><p className="text-muted-foreground">Validité</p><p className="font-medium">05/05/2025</p></div><div><p className="text-muted-foreground">Total</p><p className="font-bold text-primary">1 200 000 FCFA</p></div></div>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5"><h2 className="font-semibold mb-3">Articles</h2>
        {[1, 2, 3].map((i) => (<div key={i} className="flex justify-between py-2 border-b last:border-0 text-sm"><span>Produit #{i} × {i * 50} unités</span><span className="font-medium">{(i * 200000).toLocaleString()} FCFA</span></div>))}
      </div>
      <div className="flex gap-3">
        <Button size="sm">Accepter le devis</Button>
        <Button variant="outline" size="sm" render={<Link href={`/b2b/quotes/${quoteId}/counter`} />}><MessageSquare className="size-4" aria-hidden="true" /> Contre-proposition</Button>
        <Button variant="ghost" size="sm"><Download className="size-4" aria-hidden="true" /> PDF</Button>
      </div>
    </div>
  );
}
