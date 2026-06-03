"use client";
import { Save, Globe, CreditCard, Truck, Shield, Percent, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SECTIONS = [
  { title: "Général", icon: Globe, fields: [{ label: "Nom de la plateforme", value: "ShopConnect" }, { label: "Email de contact", value: "support@shopconnect.sn" }, { label: "Devise", value: "FCFA (XOF)" }] },
  { title: "Commissions", icon: Percent, fields: [{ label: "Commission vendeurs (%)", value: "12" }, { label: "Commission B2B (%)", value: "8" }] },
  { title: "Paiements", icon: CreditCard, fields: [{ label: "Stripe activé", value: "Oui" }, { label: "Mobile Money activé", value: "Oui" }] },
  { title: "Livraison", icon: Truck, fields: [{ label: "Partenaire par défaut", value: "DHL Express" }] },
  { title: "Sécurité", icon: Shield, fields: [{ label: "2FA obligatoire vendeurs", value: "Oui" }, { label: "Durée session (h)", value: "24" }] },
];

export default function AdminSettingsPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">Paramètres plateforme</h1>
      <div className="space-y-6">
        {SECTIONS.map((section) => (
          <div key={section.title} className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
            <h2 className="font-semibold flex items-center gap-2 mb-4"><section.icon className="size-5" aria-hidden="true" /> {section.title}</h2>
            <div className="space-y-3">
              {section.fields.map((f) => (
                <div key={f.label} className="space-y-1"><Label>{f.label}</Label><Input type="text" className="h-8" defaultValue={f.value} /></div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end mt-6"><Button><Save className="size-4" aria-hidden="true" /> Enregistrer tout</Button></div>
    </div>
  );
}
