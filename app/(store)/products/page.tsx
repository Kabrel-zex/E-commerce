"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  SlidersHorizontal,
  Grid3X3,
  List,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { productsApi } from "@/lib/api/products.api";
import { ProductGrid } from "@/components/features/products/product-grid";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const SORT_OPTIONS = [
  { value: "relevance", label: "Pertinence" },
  { value: "price_asc", label: "Prix croissant" },
  { value: "price_desc", label: "Prix décroissant" },
  { value: "rating", label: "Meilleures notes" },
  { value: "newest", label: "Nouveautés" },
];

export default function ProductsPage() {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data, isLoading } = useQuery({
    queryKey: ["products", page, sort],
    queryFn: () =>
      productsApi
        .list({ page, size: 20, sort: sort as "relevance" })
        .then((r) => r.data),
  });

  const currentSortLabel =
    SORT_OPTIONS.find((s) => s.value === sort)?.label ?? "Trier";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">Tous les produits</h1>
        <p className="text-muted-foreground mt-1">
          {data?.totalElements ?? 0} produits disponibles
        </p>
      </header>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <Button variant="outline" size="sm">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filtres
        </Button>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="sm">
                  Trier : <span className="font-medium">{currentSortLabel}</span>
                  <ChevronDown className="size-3.5" aria-hidden="true" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                {SORT_OPTIONS.map((opt) => (
                  <DropdownMenuRadioItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <ToggleGroup
            value={[viewMode]}
            onValueChange={(values) => {
              const v = values[0];
              if (v === "grid" || v === "list") setViewMode(v);
            }}
            aria-label="Mode d'affichage"
            size="sm"
          >
            <ToggleGroupItem value="grid" aria-label="Grille">
              <Grid3X3 className="size-4" aria-hidden="true" />
            </ToggleGroupItem>
            <ToggleGroupItem value="list" aria-label="Liste">
              <List className="size-4" aria-hidden="true" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      {/* Products */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl bg-card border overflow-hidden"
              aria-hidden="true"
            >
              <Skeleton className="aspect-square w-full rounded-none" />
              <div className="p-3 space-y-2">
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-6 w-1/2 mt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <ProductGrid products={data?.content ?? []} />

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <nav
              aria-label="Pagination des produits"
              className="flex justify-center mt-10"
            >
              <ul className="inline-flex items-center rounded-md border bg-background overflow-hidden">
                <li>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-none"
                    disabled={data.first}
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    aria-label="Page précédente"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </Button>
                </li>
                {Array.from({ length: Math.min(data.totalPages, 5) }).map(
                  (_, i) => {
                    const active = page === i;
                    return (
                      <li key={i}>
                        <Button
                          variant={active ? "default" : "ghost"}
                          size="sm"
                          aria-current={active ? "page" : undefined}
                          aria-label={`Page ${i + 1}`}
                          onClick={() => setPage(i)}
                          className="rounded-none min-w-9"
                        >
                          {i + 1}
                        </Button>
                      </li>
                    );
                  },
                )}
                <li>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-none"
                    disabled={data.last}
                    onClick={() => setPage((p) => p + 1)}
                    aria-label="Page suivante"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </Button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
