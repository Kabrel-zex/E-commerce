"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Store, CheckCircle, Clock, XCircle, Ban, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { adminApi } from "@/lib/api/admin.api";
import { formatCompactNumber } from "@/lib/utils/format";
import type { VendorProfile, VendorStatus } from "@/types/vendor.types";

const MOCK_VENDORS: VendorProfile[] = [
  { id: "1", name: "TechPro Store", slug: "techpro", description: "", email: "tech@store.sn", status: "ACTIVE", rating: 4.5, reviewCount: 32, productCount: 45, shopCount: 2, shops: [], kycStatus: "APPROVED", stripeConnected: true, createdAt: "" },
  { id: "2", name: "ModaAfrik", slug: "modaafrik", description: "", email: "moda@afrik.sn", status: "PENDING", rating: 0, reviewCount: 0, productCount: 0, shopCount: 0, shops: [], kycStatus: "PENDING", stripeConnected: false, createdAt: "" },
  { id: "3", name: "FoodExpress", slug: "foodexpress", description: "", email: "food@express.sn", status: "SUSPENDED", rating: 3.8, reviewCount: 18, productCount: 12, shopCount: 1, shops: [], kycStatus: "APPROVED", stripeConnected: true, createdAt: "" },
];

const STATUS_CFG: Record<VendorStatus, { label: string; badge: string; icon: typeof CheckCircle }> = {
  ACTIVE: { label: "Actif", badge: "bg-success/10 text-success", icon: CheckCircle },
  PENDING: { label: "En attente", badge: "bg-warning/10 text-warning", icon: Clock },
  SUSPENDED: { label: "Suspendu", badge: "bg-destructive/10 text-destructive", icon: Ban },
  REJECTED: { label: "Rejeté", badge: "bg-destructive/10 text-destructive", icon: XCircle },
};

const FILTER_OPTIONS: { value: VendorStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "Tous" },
  { value: "PENDING", label: "En attente" },
  { value: "ACTIVE", label: "Actifs" },
  { value: "SUSPENDED", label: "Suspendus" },
  { value: "REJECTED", label: "Rejetés" },
];

export default function AdminVendorsPage() {
  const [statusFilter, setStatusFilter] = useState<VendorStatus | "ALL">("ALL");
  const [page, setPage] = useState(0);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-vendors", statusFilter, page],
    queryFn: () =>
      adminApi
        .vendors({ page, size: 20, ...(statusFilter !== "ALL" && { kycStatus: statusFilter }) })
        .then((r) => r.data),
  });

  const vendors = data?.content ?? MOCK_VENDORS;
  const totalPages = data?.totalPages ?? 1;

  return (
    <div className="max-w-6xl space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Vendeurs</h1>
        <div className="inline-flex rounded-md border bg-muted/50 p-1">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${statusFilter === opt.value ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
              onClick={() => { setStatusFilter(opt.value); setPage(0); }}
            >
              {opt.label}
            </button>
          ))}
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
                  <th className="text-left px-4 py-3 font-medium">Vendeur</th>
                  <th className="text-left px-4 py-3 font-medium">Email</th>
                  <th className="text-left px-4 py-3 font-medium">Produits</th>
                  <th className="text-left px-4 py-3 font-medium">Boutiques</th>
                  <th className="text-left px-4 py-3 font-medium">KYC</th>
                  <th className="text-left px-4 py-3 font-medium">Statut</th>
                  <th className="text-left px-4 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((v) => {
                  const st = STATUS_CFG[v.status] ?? STATUS_CFG.PENDING;
                  const Icon = st.icon;
                  return (
                    <tr key={v.id} className="hover:bg-muted/50 border-b last:border-0">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Store className="size-4 text-muted-foreground" aria-hidden="true" />
                          <div>
                            <span className="font-medium text-sm">{v.name}</span>
                            <p className="text-xs text-muted-foreground">{v.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-sm px-4 py-3">{v.email}</td>
                      <td className="px-4 py-3">{formatCompactNumber(v.productCount)}</td>
                      <td className="px-4 py-3">{v.shopCount}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center rounded-full text-[10px] font-medium px-1.5 py-0.5 ${v.kycStatus === "APPROVED" ? "bg-success/10 text-success" : v.kycStatus === "REJECTED" ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning"}`}>
                          {v.kycStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 gap-1 ${st.badge}`}>
                          <Icon className="size-3" aria-hidden="true" /> {st.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Button variant="ghost" size="sm" render={<Link href={`/admin/vendors/${v.id}`} />} nativeButton={false}>Détails</Button>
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
