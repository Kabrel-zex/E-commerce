"use client";
import Link from "next/link";
import { Search, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ORDERS = [
  { id: "ORD-5001", customer: "Aminata D.", total: "32 500 FCFA", status: "En cours", date: "25/04/2025" },
  { id: "ORD-5002", customer: "Moussa N.", total: "15 000 FCFA", status: "Livrée", date: "23/04/2025" },
  { id: "ORD-5003", customer: "Fatou S.", total: "78 000 FCFA", status: "Litige", date: "22/04/2025" },
];

export default function AdminOrdersPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Commandes</h1><div className="relative"><Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" /><Input type="text" className="pl-9" placeholder="Rechercher..." /></div></div>
      <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground shadow-sm"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">N°</th><th className="text-left px-4 py-3 font-medium">Client</th><th className="text-left px-4 py-3 font-medium">Total</th><th className="text-left px-4 py-3 font-medium">Date</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium"></th></tr></thead><tbody>
        {ORDERS.map((o) => (<tr key={o.id} className="border-b last:border-0"><td className="font-mono text-sm px-4 py-3">{o.id}</td><td className="text-sm px-4 py-3">{o.customer}</td><td className="font-semibold px-4 py-3">{o.total}</td><td className="text-sm px-4 py-3">{o.date}</td><td className="px-4 py-3"><span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${o.status === "Litige" ? "bg-destructive/10 text-destructive" : o.status === "Livrée" ? "bg-success/10 text-success" : "bg-info/10 text-info"}`}>{o.status}</span></td><td className="px-4 py-3"><Button variant="ghost" size="sm" render={<Link href={`/admin/orders/${o.id}`} />}><Eye className="size-3" aria-hidden="true" /> Voir</Button></td></tr>))}
      </tbody></table></div>
    </div>
  );
}
