"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Wallet, ArrowDownRight, Clock, CheckCircle, XCircle, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency, formatDateTime } from "@/lib/utils/format";
import type { Payout } from "@/types/vendor.types";

const MOCK_PAYOUTS: Payout[] = [
  { id: "PAY-001", amount: 450000, currency: "XOF", status: "COMPLETED", method: "bank_transfer", createdAt: "2025-04-25T10:00:00", completedAt: "2025-04-25T14:00:00" },
  { id: "PAY-002", amount: 320000, currency: "XOF", status: "COMPLETED", method: "orange_money", createdAt: "2025-04-18T10:00:00", completedAt: "2025-04-18T12:00:00" },
  { id: "PAY-003", amount: 275000, currency: "XOF", status: "PENDING", method: "bank_transfer", createdAt: "2025-04-28T08:00:00" },
];

const STATUS_CFG: Record<string, { label: string; badge: string; icon: typeof CheckCircle }> = {
  COMPLETED: { label: "Versé", badge: "bg-success/10 text-success", icon: CheckCircle },
  PENDING: { label: "En attente", badge: "bg-warning/10 text-warning", icon: Clock },
  PROCESSING: { label: "En cours", badge: "bg-info/10 text-info", icon: Loader2 },
  FAILED: { label: "Échoué", badge: "bg-destructive/10 text-destructive", icon: XCircle },
};

const METHOD_LABELS: Record<string, string> = {
  bank_transfer: "Virement bancaire",
  orange_money: "Orange Money",
  wave: "Wave",
  stripe: "Stripe",
};

export default function PayoutsPage() {
  const [page, setPage] = useState(0);

  const { data, isLoading } = useQuery({
    queryKey: ["vendor-payouts", page],
    queryFn: () => vendorApi.payouts({ page, size: 10 }).then((r) => r.data),
  });

  const payouts = data?.content ?? MOCK_PAYOUTS;
  const totalPages = data?.totalPages ?? 1;

  const completed = payouts.filter((p) => p.status === "COMPLETED");
  const totalPaid = completed.reduce((s, p) => s + p.amount, 0);
  const pendingAmount = payouts.filter((p) => p.status === "PENDING").reduce((s, p) => s + p.amount, 0);

  return (
    <div className="max-w-5xl space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">Versements</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
          <div className="flex items-center gap-3">
            <Wallet className="size-5 text-primary" aria-hidden="true" />
            <div>
              <p className="text-xs text-muted-foreground">Solde en attente</p>
              <p className="font-bold text-lg">{formatCurrency(pendingAmount)}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
          <div className="flex items-center gap-3">
            <ArrowDownRight className="size-5 text-success" aria-hidden="true" />
            <div>
              <p className="text-xs text-muted-foreground">Total versé</p>
              <p className="font-bold text-lg">{formatCurrency(totalPaid)}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
          <div className="flex items-center gap-3">
            <Clock className="size-5 text-warning" aria-hidden="true" />
            <div>
              <p className="text-xs text-muted-foreground">Versements</p>
              <p className="font-bold text-lg">{data?.totalElements ?? payouts.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        {isLoading ? (
          <div className="flex justify-center py-12"><Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b bg-muted/50">
                <tr className="text-xs text-muted-foreground">
                  <th className="text-left px-4 py-3 font-medium">ID</th>
                  <th className="text-left px-4 py-3 font-medium">Montant</th>
                  <th className="text-left px-4 py-3 font-medium">Méthode</th>
                  <th className="text-left px-4 py-3 font-medium">Boutique</th>
                  <th className="text-left px-4 py-3 font-medium">Date</th>
                  <th className="text-left px-4 py-3 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {payouts.map((p) => {
                  const st = STATUS_CFG[p.status] ?? STATUS_CFG.PENDING;
                  const Icon = st.icon;
                  return (
                    <tr key={p.id} className="hover:bg-muted/50 border-b last:border-0">
                      <td className="font-mono text-xs px-4 py-3">{p.id.slice(0, 8)}</td>
                      <td className="font-semibold px-4 py-3">{formatCurrency(p.amount, p.currency)}</td>
                      <td className="text-sm px-4 py-3">{METHOD_LABELS[p.method] ?? p.method}</td>
                      <td className="text-sm px-4 py-3">{p.shopName ?? "—"}</td>
                      <td className="text-sm px-4 py-3">{formatDateTime(p.createdAt)}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 gap-1 ${st.badge}`}>
                          <Icon className="size-3" aria-hidden="true" /> {st.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-4">
            <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Button>
            <span className="text-sm">{page + 1} / {totalPages}</span>
            <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}>
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
