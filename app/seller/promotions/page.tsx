"use client";
import Link from "next/link";
import { Plus, Percent, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const PROMOS = [
  { id: "1", name: "Soldes d'été", discount: "15%", startDate: "01/06/2025", endDate: "30/06/2025", active: true, products: 12 },
  { id: "2", name: "Flash 48h", discount: "25%", startDate: "10/05/2025", endDate: "12/05/2025", active: false, products: 5 },
];

export default function SellerPromotionsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Promotions</h1><Button size="sm" render={<Link href="/seller/promotions/new" />}><Plus className="size-4" aria-hidden="true" /> Créer</Button></div>
      <div className="space-y-3">
        {PROMOS.map((p) => (
          <div key={p.id} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4 flex items-center justify-between">
            <div className="flex items-center gap-3"><div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center"><Percent className="size-5 text-primary" aria-hidden="true" /></div><div><p className="font-semibold text-sm">{p.name}</p><p className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="size-3" aria-hidden="true" />{p.startDate} → {p.endDate}</p></div></div>
            <div className="text-right"><span className="text-lg font-bold text-primary">{p.discount}</span><p className="text-xs text-muted-foreground">{p.products} produits</p></div>
            <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${p.active ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{p.active ? "Active" : "Terminée"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
