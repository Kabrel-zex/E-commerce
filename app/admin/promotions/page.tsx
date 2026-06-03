"use client";
import { Plus, Percent, Trash2, Eye } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const PROMOS = [
  { id: "1", name: "Soldes de lancement", code: "LAUNCH20", discount: "20%", uses: 1456, maxUses: 5000, active: true },
  { id: "2", name: "Black Friday", code: "BF25", discount: "25%", uses: 3200, maxUses: 3200, active: false },
  { id: "3", name: "Fidélité Or", code: "GOLD10", discount: "10%", uses: 89, maxUses: null, active: true },
];

export default function AdminPromotionsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Promotions plateforme</h1><Button size="sm" render={<Link href="/admin/promotions/new" />}><Plus className="size-4" aria-hidden="true" /> Créer</Button></div>
      <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground shadow-sm"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">Nom</th><th className="text-left px-4 py-3 font-medium">Code</th><th className="text-left px-4 py-3 font-medium">Remise</th><th className="text-left px-4 py-3 font-medium">Utilisations</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium"></th></tr></thead><tbody>
        {PROMOS.map((p) => (<tr key={p.id} className="border-b last:border-0"><td className="flex items-center gap-2 px-4 py-3"><Percent className="size-4 text-primary" aria-hidden="true" /><span className="font-medium text-sm">{p.name}</span></td><td className="font-mono text-sm px-4 py-3">{p.code}</td><td className="font-semibold px-4 py-3">{p.discount}</td><td className="text-sm px-4 py-3">{p.uses}{p.maxUses ? ` / ${p.maxUses}` : ""}</td><td className="px-4 py-3">{p.active ? <span className="inline-flex items-center rounded-full bg-success/10 text-success text-xs font-medium px-2 py-0.5">Active</span> : <span className="inline-flex items-center rounded-full bg-muted/10 text-muted-foreground text-xs font-medium px-2 py-0.5">Expirée</span>}</td><td className="px-4 py-3 flex gap-1"><Button variant="ghost" size="sm"><Eye className="size-3" aria-hidden="true" /></Button><Button variant="ghost" size="sm" className="text-destructive"><Trash2 className="size-3" aria-hidden="true" /></Button></td></tr>))}
      </tbody></table></div>
    </div>
  );
}
