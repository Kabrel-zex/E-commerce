"use client";
import { Save, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ShippingSettingsPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Configuration livraison</h1>
      <form className="space-y-4">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold flex items-center gap-2"><Truck className="size-5" aria-hidden="true" /> Zones de livraison</h2>
          <div className="space-y-3 mt-3">
            {[{ zone: "Dakar", price: 1500, delay: "1-2 jours" }, { zone: "Sénégal (hors Dakar)", price: 3000, delay: "3-5 jours" }, { zone: "International", price: 15000, delay: "7-14 jours" }].map((z, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg border">
                <label className="flex items-center gap-2 flex-1"><input type="checkbox" className="size-4 rounded border border-primary text-primary focus-visible:ring-1 focus-visible:ring-ring" defaultChecked /><span className="text-sm font-medium">{z.zone}</span></label>
                <Input type="number" className="w-28" defaultValue={z.price} />
                <span className="text-xs text-muted-foreground">{z.delay}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-1"><Label>Livraison gratuite à partir de (FCFA)</Label><Input type="number" defaultValue={25000} /></div>
        <div className="flex justify-end"><Button type="submit"><Save className="size-4" aria-hidden="true" /> Enregistrer</Button></div>
      </form>
    </div>
  );
}
