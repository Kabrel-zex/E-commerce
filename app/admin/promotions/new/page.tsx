"use client";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function NewAdminPromotionPage() {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/admin/promotions" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Nouvelle promotion</h1></div>
      <form className="space-y-4">
        <div className="space-y-1"><Label>Nom</Label><Input type="text" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1"><Label>Code promo</Label><Input type="text" className="font-mono" placeholder="PROMO2025" /></div>
          <div className="space-y-1"><Label>Type</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Pourcentage</option><option>Montant fixe</option><option>Livraison gratuite</option></select></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1"><Label>Valeur</Label><Input type="number" /></div>
          <div className="space-y-1"><Label>Limite d&apos;utilisations</Label><Input type="number" placeholder="Illimité" /></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1"><Label>Date début</Label><Input type="date" /></div>
          <div className="space-y-1"><Label>Date fin</Label><Input type="date" /></div>
        </div>
        <div className="space-y-1"><Label>Montant min. de commande (FCFA)</Label><Input type="number" /></div>
        <div className="flex justify-end gap-3"><Button variant="ghost" render={<Link href="/admin/promotions" />}>Annuler</Button><Button type="submit"><Save className="size-4" aria-hidden="true" /> Créer</Button></div>
      </form>
    </div>
  );
}
