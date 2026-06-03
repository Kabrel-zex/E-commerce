"use client";
import { Sparkles, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";

const SUGGESTIONS = [
  { product: "Smartphone X Pro", current: 25000, suggested: 23500, trend: "down" as const, reason: "Concurrence forte, optimiser la conversion" },
  { product: "Casque Bluetooth", current: 12000, suggested: 14500, trend: "up" as const, reason: "Demande croissante, marge optimisable" },
  { product: "Chargeur USB-C", current: 5000, suggested: 5000, trend: "stable" as const, reason: "Prix optimal actuel" },
];

const TREND_ICON = { up: TrendingUp, down: TrendingDown, stable: Minus };

export default function AIPricingPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6"><Sparkles className="size-6 text-primary" aria-hidden="true" /><h1 className="text-2xl font-bold">Tarification IA</h1></div>
      <div className="rounded-lg bg-info/10 border border-info/30 text-info px-4 py-3 mb-6 text-sm" role="alert">Les suggestions sont basées sur l&apos;analyse des prix concurrents, la demande et vos marges.</div>
      <div className="space-y-3">
        {SUGGESTIONS.map((s, i) => {
          const Icon = TREND_ICON[s.trend];
          const diff = s.suggested - s.current;
          return (
            <div key={i} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4 flex items-center justify-between">
              <div><p className="font-semibold text-sm">{s.product}</p><p className="text-xs text-muted-foreground">{s.reason}</p></div>
              <div className="flex items-center gap-6">
                <div className="text-center"><p className="text-xs text-muted-foreground">Actuel</p><p className="font-mono text-sm">{s.current.toLocaleString()} FCFA</p></div>
                <Icon className={`size-5 ${s.trend === "up" ? "text-success" : s.trend === "down" ? "text-destructive" : "text-foreground/30"}`} aria-hidden="true" />
                <div className="text-center"><p className="text-xs text-muted-foreground">Suggestion</p><p className="font-mono text-sm font-bold">{s.suggested.toLocaleString()} FCFA</p></div>
                <span className={`text-xs font-semibold ${diff > 0 ? "text-success" : diff < 0 ? "text-destructive" : ""}`}>{diff > 0 ? "+" : ""}{diff.toLocaleString()}</span>
                <Button size="sm" disabled={diff === 0}>Appliquer</Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
