"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function NewQuotePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/b2b/quotes" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Nouveau devis</h1></div>
      <form onSubmit={(e) => { e.preventDefault(); setLoading(true); setTimeout(() => router.push("/b2b/quotes"), 500); }} className="space-y-4">
        <div className="space-y-1"><Label>Fournisseur</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Sélectionner</option><option>TechSupply</option><option>ModeWholesale</option></select></div>
        <div className="space-y-1"><Label>Produits</Label><textarea className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={3} placeholder="Listez les produits et quantités souhaités..." /></div>
        <div className="space-y-1"><Label>Notes</Label><textarea className="flex min-h-[40px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={2} placeholder="Instructions ou conditions..." /></div>
        <div className="flex justify-end gap-3"><Button variant="ghost" render={<Link href="/b2b/quotes" />}>Annuler</Button><Button type="submit" disabled={loading}><Send className="size-4" aria-hidden="true" /> Soumettre</Button></div>
      </form>
    </div>
  );
}
