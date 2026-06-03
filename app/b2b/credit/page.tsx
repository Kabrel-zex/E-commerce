"use client";
import { CreditCard, TrendingUp, TrendingDown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function B2BCreditPage() {
  const creditLimit = 10000000;
  const creditUsed = 4500000;
  const available = creditLimit - creditUsed;
  const pct = (creditUsed / creditLimit) * 100;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Ligne de crédit</h1>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <div className="flex items-center gap-4 mb-4"><div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center"><CreditCard className="size-6 text-primary" aria-hidden="true" /></div><div><p className="text-sm text-muted-foreground">Disponible</p><p className="text-2xl font-bold">{available.toLocaleString()} FCFA</p></div></div>
        <progress className="w-full h-2 rounded-full bg-muted" value={pct} max="100" />
        <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>Utilisé: {creditUsed.toLocaleString()} FCFA</span><span>Limite: {creditLimit.toLocaleString()} FCFA</span></div>
      </div>
      <h2 className="font-semibold mb-3">Historique</h2>
      <div className="space-y-2">
        {[{ label: "Commande B2B-001", amount: "-1 500 000", icon: TrendingDown, color: "text-destructive" },
        { label: "Paiement facture INV-001", amount: "+1 500 000", icon: TrendingUp, color: "text-success" },
        { label: "Commande B2B-003", amount: "-3 200 000", icon: TrendingDown, color: "text-destructive" },
        ].map((ev, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-lg border"><div className="flex items-center gap-3"><ev.icon className={`size-4 ${ev.color}`} aria-hidden="true" /><span className="text-sm">{ev.label}</span></div><span className={`text-sm font-semibold ${ev.color}`}>{ev.amount} FCFA</span></div>
        ))}
      </div>
    </div>
  );
}
