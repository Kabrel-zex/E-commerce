"use client";
import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const INVOICES = [
  { id: "INV-001", order: "B2B-001", amount: "1 500 000 FCFA", status: "Payée", dueDate: "15/05/2025" },
  { id: "INV-002", order: "B2B-003", amount: "3 200 000 FCFA", status: "En attente", dueDate: "30/04/2025" },
];

export default function B2BInvoicesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Factures</h1>
      <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground shadow-sm"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">N°</th><th className="text-left px-4 py-3 font-medium">Commande</th><th className="text-left px-4 py-3 font-medium">Montant</th><th className="text-left px-4 py-3 font-medium">Échéance</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium"></th></tr></thead><tbody>
        {INVOICES.map((inv) => (<tr key={inv.id} className="border-b last:border-0"><td className="font-mono text-sm px-4 py-3">{inv.id}</td><td className="px-4 py-3">{inv.order}</td><td className="font-semibold px-4 py-3">{inv.amount}</td><td className="text-sm px-4 py-3">{inv.dueDate}</td><td className="px-4 py-3"><span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${inv.status === "Payée" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>{inv.status}</span></td><td className="px-4 py-3"><Button variant="ghost" size="sm" render={<Link href={`/b2b/invoices/${inv.id}`} />}><Download className="size-3" aria-hidden="true" /> PDF</Button></td></tr>))}
      </tbody></table></div>
    </div>
  );
}
