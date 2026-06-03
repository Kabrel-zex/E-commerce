"use client";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const ORDERS = [
  { id: "B2B-001", total: "1 500 000 FCFA", status: "En cours", date: "22/04/2025", items: 12 },
  { id: "B2B-002", total: "800 000 FCFA", status: "En attente approbation", date: "20/04/2025", items: 5 },
  { id: "B2B-003", total: "3 200 000 FCFA", status: "Livrée", date: "15/04/2025", items: 24 },
];

export default function B2BOrdersPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Commandes B2B</h1><Button size="sm" render={<Link href="/b2b/orders/new" />}><Plus className="size-4" aria-hidden="true" /> Nouvelle commande</Button></div>
      <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground shadow-sm"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">N°</th><th className="text-left px-4 py-3 font-medium">Date</th><th className="text-left px-4 py-3 font-medium">Articles</th><th className="text-left px-4 py-3 font-medium">Total</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium"></th></tr></thead><tbody>
        {ORDERS.map((o) => (<tr key={o.id} className="border-b last:border-0"><td className="font-mono text-sm px-4 py-3">{o.id}</td><td className="text-sm px-4 py-3">{o.date}</td><td className="px-4 py-3">{o.items}</td><td className="font-semibold px-4 py-3">{o.total}</td><td className="px-4 py-3"><span className="inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 border">{o.status}</span></td><td className="px-4 py-3"><Button variant="ghost" size="sm" render={<Link href={`/b2b/orders/${o.id}`} />}>Voir</Button></td></tr>))}
      </tbody></table></div>
    </div>
  );
}
