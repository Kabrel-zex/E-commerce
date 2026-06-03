"use client";
import { ShieldAlert, AlertTriangle, CheckCircle, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const ALERTS = [
  { id: "1", type: "Commande suspecte", description: "3 commandes identiques depuis IPs différentes en 5 min", severity: "high", date: "25/04/2025 14:30", status: "new" },
  { id: "2", type: "Tentative de paiement", description: "5 cartes différentes utilisées par le même compte", severity: "critical", date: "25/04/2025 12:15", status: "new" },
  { id: "3", type: "Avis suspect", description: "Pattern de faux avis détecté sur 3 produits", severity: "medium", date: "24/04/2025 18:00", status: "reviewed" },
];

const SEVERITY = { critical: "bg-destructive/10 text-destructive", high: "bg-warning/10 text-warning", medium: "bg-info/10 text-info" };

export default function AdminFraudPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6"><ShieldAlert className="size-6 text-destructive" aria-hidden="true" /><h1 className="text-2xl font-bold">Détection de fraude</h1></div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-4 text-center"><p className="text-2xl font-bold text-destructive">2</p><p className="text-xs text-muted-foreground">Alertes critiques</p></div>
        <div className="rounded-xl bg-warning/10 border border-warning/20 p-4 text-center"><p className="text-2xl font-bold text-warning">5</p><p className="text-xs text-muted-foreground">En investigation</p></div>
        <div className="rounded-xl bg-success/10 border border-success/20 p-4 text-center"><p className="text-2xl font-bold text-success">142</p><p className="text-xs text-muted-foreground">Bloquées ce mois</p></div>
      </div>
      <div className="space-y-3">
        {ALERTS.map((a) => (
          <div key={a.id} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4 flex flex-row items-center justify-between">
            <div className="flex items-center gap-3"><AlertTriangle className={`size-5 ${a.severity === "critical" ? "text-destructive" : a.severity === "high" ? "text-warning" : "text-info"}`} aria-hidden="true" /><div><p className="font-semibold text-sm">{a.type}</p><p className="text-xs text-muted-foreground">{a.description}</p><p className="text-xs text-muted-foreground/70">{a.date}</p></div></div>
            <div className="flex items-center gap-2"><span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${SEVERITY[a.severity as keyof typeof SEVERITY]}`}>{a.severity}</span>{a.status === "new" ? <Button variant="outline" size="sm"><Eye className="size-3" aria-hidden="true" /> Examiner</Button> : <span className="inline-flex items-center rounded-full bg-muted/10 text-muted-foreground text-xs font-medium px-2 py-0.5 gap-1"><CheckCircle className="size-3" aria-hidden="true" />Examiné</span>}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
