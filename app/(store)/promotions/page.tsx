"use client";

import { Tag, Clock, Percent } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const MOCK_PROMOS = [
  { id: "1", code: "WELCOME20", label: "20% sur votre première commande", minAmount: 5000, expiresAt: "2025-06-30", active: true },
  { id: "2", code: "SUMMER15", label: "15% sur les articles d'été", minAmount: 10000, expiresAt: "2025-08-31", active: true },
  { id: "3", code: "FLASH50", label: "50% sur une sélection flash", minAmount: 0, expiresAt: "2025-05-15", active: true },
];

export default function PromotionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Promotions & Offres</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_PROMOS.map((promo) => (
          <article
            key={promo.id}
            className="rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md transition-shadow p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                aria-hidden="true"
                className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"
              >
                <Percent className="size-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-sm">{promo.label}</h2>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="size-3" aria-hidden="true" />
                  Jusqu&apos;au{" "}
                  {new Date(promo.expiresAt).toLocaleDateString("fr-FR")}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <code className="bg-primary/5 text-primary px-3 py-1.5 rounded-lg text-sm font-mono font-bold inline-flex items-center gap-1">
                <Tag className="size-3.5" aria-hidden="true" /> {promo.code}
              </code>
              {promo.minAmount > 0 && (
                <span className="text-xs text-muted-foreground tabular-nums">
                  Min. {promo.minAmount.toLocaleString("fr-FR")} FCFA
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Button render={<Link href="/products" />}>Voir les produits</Button>
      </div>
    </div>
  );
}
