"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Package } from "lucide-react";
import { productsApi } from "@/lib/api/products.api";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function CategoriesPage() {
  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => productsApi.categories().then((r) => r.data),
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Toutes les catégories</h1>

      {isLoading ? (
        <div
          role="status"
          aria-label="Chargement des catégories"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories?.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="flex flex-col rounded-xl bg-card text-card-foreground border hover:border-primary/30 hover:shadow-md transition-all p-6 group"
            >
              <div
                aria-hidden="true"
                className={cn(
                  "size-12 rounded-xl flex items-center justify-center mb-3 overflow-hidden",
                  cat.image ? "bg-muted" : "bg-primary/10",
                )}
              >
                {cat.image ? (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    width={48}
                    height={48}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <Package className="size-5 text-primary" />
                )}
              </div>
              <h3 className="font-semibold group-hover:text-primary transition-colors">
                {cat.name}
              </h3>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground">
                  {cat.productCount} produits
                </span>
                <ChevronRight
                  className="size-4 text-muted-foreground group-hover:text-primary transition-colors"
                  aria-hidden="true"
                />
              </div>
              {cat.children && cat.children.length > 0 && (
                <div className="mt-3 space-y-1">
                  {cat.children.slice(0, 3).map((child) => (
                    <span key={child.id} className="text-xs text-muted-foreground block">{child.name}</span>
                  ))}
                  {cat.children.length > 3 && (
                    <span className="text-xs text-primary">+{cat.children.length - 3} autres</span>
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
