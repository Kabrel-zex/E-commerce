"use client";

import { useParams } from "next/navigation";
import { Store, Star, MapPin, ShieldCheck } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function VendorStorePage() {
  const { vendorSlug } = useParams<{ vendorSlug: string }>();

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="rounded-xl bg-background border shadow-sm mb-6 p-6">
        <div className="flex items-start gap-4">
          <div className="size-16 rounded-xl bg-primary/10 flex items-center justify-center">
            <Store className="size-8 text-primary" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold capitalize">{vendorSlug?.replace(/-/g, " ")}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Star className="size-4 text-yellow-500" aria-hidden="true" /> 4.8 (320 avis)</span>
              <span className="flex items-center gap-1"><MapPin className="size-4" aria-hidden="true" /> Dakar, Sénégal</span>
              <span className="flex items-center gap-1"><ShieldCheck className="size-4 text-success" aria-hidden="true" /> Vérifié</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">Boutique spécialisée en produits de qualité. Livraison rapide et service client réactif.</p>
          </div>
        </div>
      </div>
      <h2 className="text-lg font-semibold mb-4">Produits de la boutique</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-64 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
