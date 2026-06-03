"use client";
import { Building2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export default function B2BPricingPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6"><Building2 className="size-6 text-primary" aria-hidden="true" /><h1 className="text-2xl font-bold">Tarification B2B</h1></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <h2 className="font-semibold mb-4">Paliers de remise par quantité</h2>
        <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">Quantité min.</th><th className="text-left px-4 py-3 font-medium">Remise (%)</th><th className="text-left px-4 py-3 font-medium"></th></tr></thead><tbody>
          {[{ min: 10, discount: 5 }, { min: 50, discount: 10 }, { min: 100, discount: 15 }, { min: 500, discount: 20 }].map((tier, i) => (
            <tr key={i} className="border-b last:border-0"><td className="px-4 py-3"><Input type="number" className="w-24" defaultValue={tier.min} /></td><td className="px-4 py-3"><Input type="number" className="w-20" defaultValue={tier.discount} /></td><td className="px-4 py-3"><Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Supprimer</Button></td></tr>
          ))}
        </tbody></table></div>
        <Button variant="outline" size="sm" className="mt-3">+ Ajouter un palier</Button>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <h2 className="font-semibold mb-4">Tarifs entreprise personnalisés</h2>
        <p className="text-sm text-muted-foreground mb-3">Définissez des prix spéciaux pour certaines entreprises partenaires.</p>
        <Skeleton className="h-32 rounded-lg" />
      </div>
      <div className="mt-4 flex justify-end"><Button><Save className="size-4" aria-hidden="true" /> Enregistrer</Button></div>
    </div>
  );
}
