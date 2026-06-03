"use client";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function NewRecurringOrderPage() {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/b2b/recurring-orders" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Créer commande récurrente</h1></div>
      <form className="space-y-4">
        <div className="space-y-1"><Label>Nom du modèle</Label><input type="text" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" placeholder="Réapprovisionnement bureautique" /></div>
        <div className="space-y-1"><Label>Fréquence</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option value="WEEKLY">Hebdomadaire</option><option value="BIWEEKLY">Bi-mensuelle</option><option value="MONTHLY">Mensuelle</option></select></div>
        <div className="space-y-1"><Label>Produits</Label><textarea className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={3} placeholder="Listez les produits et quantités..." /></div>
        <div className="flex justify-end gap-3"><Button variant="ghost" render={<Link href="/b2b/recurring-orders" />}>Annuler</Button><Button type="submit"><Save className="size-4" aria-hidden="true" /> Créer</Button></div>
      </form>
    </div>
  );
}
