"use client";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CounterQuotePage() {
  const { quoteId } = useParams<{ quoteId: string }>();
  const router = useRouter();
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href={`/b2b/quotes/${quoteId}`} />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Contre-proposition</h1></div>
      <div className="rounded-lg bg-info/10 text-info border border-info/20 p-3 mb-4 text-sm" role="alert">Maximum 3 tours de négociation autorisés.</div>
      <form onSubmit={(e) => { e.preventDefault(); router.push(`/b2b/quotes/${quoteId}`); }} className="space-y-4">
        <div className="space-y-1"><Label>Votre proposition de prix</Label><Input type="number" placeholder="Montant total en FCFA" /></div>
        <div className="space-y-1"><Label>Justification</Label><textarea className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={3} placeholder="Expliquez votre contre-proposition..." /></div>
        <div className="flex justify-end gap-3"><Button variant="ghost" render={<Link href={`/b2b/quotes/${quoteId}`} />}>Annuler</Button><Button type="submit"><Send className="size-4" aria-hidden="true" /> Envoyer</Button></div>
      </form>
    </div>
  );
}
