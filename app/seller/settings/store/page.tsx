"use client";
import { Save, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function StoreSettingsPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Paramètres boutique</h1>
      <form className="space-y-4">
        <div className="space-y-1"><Label>Nom de la boutique</Label><Input type="text" defaultValue="Ma Boutique" /></div>
        <div className="space-y-1"><Label>Description</Label><textarea className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={3} defaultValue="Boutique spécialisée en produits de qualité." /></div>
        <div className="space-y-1"><Label>Logo</Label><div className="flex items-center gap-4"><div className="size-16 bg-muted rounded-xl" /><Button variant="outline" size="sm"><Upload className="size-4" aria-hidden="true" /> Changer</Button></div></div>
        <div className="space-y-1"><Label>Bannière</Label><div className="border-2 border-dashed border-border rounded-xl p-6 text-center"><Upload className="size-5 text-foreground/20 mx-auto mb-1" aria-hidden="true" /><p className="text-xs text-muted-foreground">1200×400 recommandé</p></div></div>
        <div className="space-y-1"><Label>Politique de retour</Label><textarea className="flex min-h-[40px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={2} defaultValue="Retour accepté sous 14 jours." /></div>
        <div className="flex justify-end"><Button type="submit"><Save className="size-4" aria-hidden="true" /> Enregistrer</Button></div>
      </form>
    </div>
  );
}
