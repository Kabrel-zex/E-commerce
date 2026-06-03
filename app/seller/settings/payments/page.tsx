"use client";
import { Save, CreditCard, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PaymentSettingsPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Configuration des paiements</h1>
      <form className="space-y-6">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold flex items-center gap-2"><CreditCard className="size-5" aria-hidden="true" /> Virement bancaire</h2>
          <div className="space-y-3 mt-3">
            <div className="space-y-1"><Label>IBAN</Label><Input type="text" className="font-mono" defaultValue="SN08 XXXX XXXX XXXX XXXX" /></div>
            <div className="space-y-1"><Label>BIC/SWIFT</Label><Input type="text" defaultValue="SGBSSNDA" /></div>
          </div>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold flex items-center gap-2"><Smartphone className="size-5" aria-hidden="true" /> Mobile Money</h2>
          <div className="space-y-3 mt-3">
            <div className="space-y-1"><Label>Opérateur</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Orange Money</option><option>Wave</option><option>Free Money</option></select></div>
            <div className="space-y-1"><Label>Numéro</Label><Input type="tel" defaultValue="+221 77 XXX XX XX" /></div>
          </div>
        </div>
        <div className="flex justify-end"><Button type="submit"><Save className="size-4" aria-hidden="true" /> Enregistrer</Button></div>
      </form>
    </div>
  );
}
