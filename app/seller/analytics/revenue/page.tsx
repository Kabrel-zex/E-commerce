"use client";
import { TrendingUp, DollarSign } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function RevenueAnalyticsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Revenus détaillés</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4"><div className="flex items-center gap-3"><DollarSign className="size-5 text-success" aria-hidden="true" /><div><p className="text-xs text-muted-foreground">Ce mois</p><p className="font-bold">1 250 000 FCFA</p></div></div></div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4"><div className="flex items-center gap-3"><TrendingUp className="size-5 text-primary" aria-hidden="true" /><div><p className="text-xs text-muted-foreground">Croissance</p><p className="font-bold text-success">+18%</p></div></div></div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4"><div className="flex items-center gap-3"><DollarSign className="size-5 text-info" aria-hidden="true" /><div><p className="text-xs text-muted-foreground">Panier moyen</p><p className="font-bold">32 500 FCFA</p></div></div></div>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5"><h2 className="font-semibold mb-4">Évolution des revenus</h2><Skeleton className="h-64 rounded-lg" /></div>
    </div>
  );
}
