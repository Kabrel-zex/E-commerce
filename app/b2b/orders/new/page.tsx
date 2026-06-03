"use client";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function NewB2BOrderPage() {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/b2b/orders" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Passer commande B2B</h1></div>
      <form className="space-y-4">
        <div className="space-y-1"><Label>Fournisseur / Devis accepté</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Sélectionner un devis</option><option>QT-002 — ModeWholesale (Accepté)</option></select></div>
        <div className="space-y-1"><Label>Adresse de livraison</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Siège social — Dakar</option><option>Entrepôt — Thiès</option></select></div>
        <div className="space-y-1"><Label>Notes</Label><textarea className="flex min-h-[40px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={2} /></div>
        <div className="flex justify-end gap-3"><Button variant="ghost" render={<Link href="/b2b/orders" />}>Annuler</Button><Button type="submit"><Send className="size-4" aria-hidden="true" /> Passer commande</Button></div>
      </form>
    </div>
  );
}
