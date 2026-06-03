"use client";

import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Search, Loader2 } from "lucide-react";
import { searchApi } from "@/lib/api/search.api";
import { ProductGrid } from "@/components/features/products/product-grid";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Suspense } from "react";

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";

  const { data, isLoading } = useQuery({
    queryKey: ["search", q],
    queryFn: () => searchApi.search({ q, page: 0, size: 20 }).then((r) => r.data),
    enabled: q.length > 0,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
          <Search className="w-4 h-4" />
          Résultats pour
        </div>
        <h1 className="text-3xl font-bold">&ldquo;{q}&rdquo;</h1>
        {data && (
          <p className="text-muted-foreground mt-1">{data.total} résultat{data.total !== 1 ? "s" : ""}</p>
        )}
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-label="Chargement des résultats"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl bg-card border overflow-hidden"
              aria-hidden="true"
            >
              <Skeleton className="aspect-square w-full rounded-none" />
              <div className="p-3 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-6 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : q && data ? (
        data.hits && data.hits.length > 0 ? (
          <ProductGrid products={data.hits} />
        ) : (
          <EmptyState
            icon={Search}
            title={`Aucun résultat pour « ${q} »`}
            description="Essaie avec d'autres mots-clés ou parcours nos catégories."
            action={{ label: "Voir tous les produits", href: "/products" }}
          />
        )
      ) : (
        <EmptyState
          icon={Search}
          title="Lance une recherche"
          description="Saisis un terme dans la barre de recherche pour explorer nos produits."
        />
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Chargement"
          className="flex justify-center py-16"
        >
          <Loader2
            className="size-8 animate-spin text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
