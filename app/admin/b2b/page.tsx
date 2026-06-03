"use client";
import Link from "next/link";
import { Building2, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const COMPANIES = [
  { id: "1", name: "AfriTech SARL", contact: "amadou@afritech.sn", status: "active", creditLimit: "10M", orders: 24 },
  { id: "2", name: "ModeGroup SA", contact: "fatou@modegroup.sn", status: "pending", creditLimit: "5M", orders: 0 },
  { id: "3", name: "FoodImport", contact: "moussa@foodimport.sn", status: "suspended", creditLimit: "2M", orders: 8 },
];

const STATUS = { active: { label: "Actif", badge: "bg-success/10 text-success", icon: CheckCircle }, pending: { label: "En attente", badge: "bg-warning/10 text-warning", icon: Clock }, suspended: { label: "Suspendu", badge: "bg-destructive/10 text-destructive", icon: XCircle } };

export default function AdminB2BPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Gestion B2B</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4 text-center"><p className="text-2xl font-bold">3</p><p className="text-xs text-muted-foreground">Entreprises</p></div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4 text-center"><p className="text-2xl font-bold">17M</p><p className="text-xs text-muted-foreground">Crédit total alloué</p></div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4 text-center"><p className="text-2xl font-bold">32</p><p className="text-xs text-muted-foreground">Commandes B2B</p></div>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground shadow-sm"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">Entreprise</th><th className="text-left px-4 py-3 font-medium">Contact</th><th className="text-left px-4 py-3 font-medium">Crédit</th><th className="text-left px-4 py-3 font-medium">Commandes</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium"></th></tr></thead><tbody>
        {COMPANIES.map((c) => {
          const s = STATUS[c.status as keyof typeof STATUS]; return (
            <tr key={c.id} className="border-b last:border-0"><td className="flex items-center gap-2 px-4 py-3"><Building2 className="size-4 text-muted-foreground" aria-hidden="true" /><span className="font-medium text-sm">{c.name}</span></td><td className="text-sm px-4 py-3">{c.contact}</td><td className="font-semibold px-4 py-3">{c.creditLimit} FCFA</td><td className="px-4 py-3">{c.orders}</td><td className="px-4 py-3"><span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 gap-1 ${s.badge}`}><s.icon className="size-3" aria-hidden="true" />{s.label}</span></td><td className="px-4 py-3"><Button variant="ghost" size="sm" render={<Link href={`/admin/b2b/${c.id}`} />}>Détails</Button></td></tr>
          );
        })}
      </tbody></table></div>
    </div>
  );
}
