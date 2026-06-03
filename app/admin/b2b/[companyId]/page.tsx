"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminB2BCompanyPage() {
  const { companyId } = useParams<{ companyId: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/admin/b2b" />} nativeButton={false}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Entreprise #{companyId}</h1></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <div className="grid grid-cols-2 gap-4 text-sm"><div><p className="text-muted-foreground">Raison sociale</p><p className="font-medium">AfriTech SARL</p></div><div><p className="text-muted-foreground">SIRET</p><p className="font-mono">SN1234567890</p></div><div><p className="text-muted-foreground">Contact principal</p><p>amadou@afritech.sn</p></div><div><p className="text-muted-foreground">Inscrit le</p><p>05/02/2025</p></div></div>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <h2 className="font-semibold mb-3">Crédit</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1"><Label>Limite (FCFA)</Label><Input type="number" defaultValue={10000000} /></div>
          <div className="space-y-1"><Label>Conditions de paiement (jours)</Label><Input type="number" defaultValue={30} /></div>
        </div>
      </div>
      <div className="flex gap-3"><Button><Save className="size-4" aria-hidden="true" /> Enregistrer</Button><Button variant="outline" size="sm" className="text-success border-success hover:bg-success/10">Approuver</Button><Button variant="outline" size="sm" className="text-destructive border-destructive hover:bg-destructive/10">Suspendre</Button></div>
    </div>
  );
}
