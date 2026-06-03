"use client";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function NewPromotionPage() {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/seller/promotions" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Créer une promotion</h1></div>
      <form className="space-y-4">
        <div className="space-y-1"><Label>Nom</Label><Input type="text" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1"><Label>Type</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Pourcentage</option><option>Montant fixe</option><option>Livraison gratuite</option></select></div>
          <div className="space-y-1"><Label>Valeur</Label><Input type="number" placeholder="15" /></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1"><Label>Date début</Label><Input type="date" /></div>
          <div className="space-y-1"><Label>Date fin</Label><Input type="date" /></div>
        </div>
        <div className="space-y-1"><Label>Produits concernés</Label><textarea className="flex min-h-[40px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={2} placeholder="Tous ou sélectionnez..." /></div>
        <div className="flex justify-end gap-3"><Button variant="ghost" render={<Link href="/seller/promotions" />}>Annuler</Button><Button type="submit"><Save className="size-4" aria-hidden="true" /> Créer</Button></div>
      </form>
    </div>
  );
}
