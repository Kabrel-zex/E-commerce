"use client";
import Link from "next/link";
import { Plus, FileText, Clock, CheckCircle, XCircle } from "lucide-react";

const QUOTES = [
  { id: "QT-001", vendor: "TechSupply", total: "1 200 000 FCFA", status: "SUBMITTED", date: "20/04/2025", validUntil: "05/05/2025" },
  { id: "QT-002", vendor: "ModeWholesale", total: "850 000 FCFA", status: "ACCEPTED", date: "15/04/2025", validUntil: "30/04/2025" },
  { id: "QT-003", vendor: "FoodDistrib", total: "2 100 000 FCFA", status: "COUNTERED", date: "10/04/2025", validUntil: "25/04/2025" },
];

const STATUS_MAP: Record<string, { label: string; badge: string; icon: React.ElementType }> = {
  SUBMITTED: { label: "Soumis", badge: "bg-info/10 text-info", icon: Clock },
  ACCEPTED: { label: "Accepté", badge: "bg-success/10 text-success", icon: CheckCircle },
  COUNTERED: { label: "Contre-offre", badge: "bg-warning/10 text-warning", icon: FileText },
  REJECTED: { label: "Rejeté", badge: "bg-destructive/10 text-destructive", icon: XCircle },
};

export default function QuotesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Devis</h1>
        <Button size="sm" render={<Link href="/b2b/quotes/new" />}><Plus className="size-4" aria-hidden="true" /> Nouveau devis</Button>
      </div>
      <div className="space-y-3">
        {QUOTES.map((q) => {
          const s = STATUS_MAP[q.status];
          return (
            <Link key={q.id} href={`/b2b/quotes/${q.id}`} className="rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md transition-shadow block p-4">
              <div className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-lg bg-muted flex items-center justify-center"><s.icon className="size-5" aria-hidden="true" /></div>
                  <div><p className="font-semibold text-sm">{q.id}</p><p className="text-xs text-muted-foreground">{q.vendor} — {q.date}</p></div>
                </div>
                <div className="text-right"><p className="font-bold text-sm">{q.total}</p><span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${s.badge}`}>{s.label}</span></div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
