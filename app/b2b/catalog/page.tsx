"use client";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export default function B2BCatalogPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Catalogue B2B</h1>
        <div className="flex gap-2">
          <div className="relative"><Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" /><Input type="text" className="pl-9" placeholder="Rechercher..." /></div>
          <Button variant="outline" size="sm"><SlidersHorizontal className="size-4" aria-hidden="true" /> Filtres</Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
            <Skeleton className="h-32 rounded-lg mb-3" />
            <h3 className="font-semibold text-sm">Produit B2B #{i + 1}</h3>
            <div className="flex items-center justify-between mt-2">
              <div><p className="text-xs text-muted-foreground">À partir de</p><p className="font-bold text-primary text-sm">5 000 FCFA / unité</p></div>
              <span className="inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 border">MOQ: 100</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
