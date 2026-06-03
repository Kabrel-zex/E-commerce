"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { productsApi } from "@/lib/api/products.api";
import { ProductGrid } from "@/components/features/products/product-grid";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: products, isLoading } = useQuery({
    queryKey: ["category-products", slug],
    queryFn: () => productsApi.categoryProducts(slug),
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl md:text-3xl font-bold capitalize">
          {slug?.replace(/-/g, " ")}
        </h1>
        <Button variant="outline" size="sm">
          <SlidersHorizontal className="size-4" aria-hidden="true" /> Filtres
        </Button>
      </div>
      {isLoading ? (
        <div
          role="status"
          aria-label="Chargement des produits"
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-xl" />
          ))}
        </div>
      ) : (
        <ProductGrid products={products?.data?.content || []} />
      )}
    </div>
  );
}
