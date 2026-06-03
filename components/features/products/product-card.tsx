"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { formatCurrency } from "@/lib/utils/format";
import { useCartStore } from "@/stores/cart.store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product.types";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const hasDiscount =
    product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.compareAtPrice! - product.price) / product.compareAtPrice!) *
          100,
      )
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      image: product.images[0]?.url ?? "/images/placeholder-product.webp",
      price: product.price,
      quantity: 1,
      maxQuantity: product.stock,
      vendorId: product.vendor.id,
      vendorName: product.vendor.name,
      sku: product.sku,
    });
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // TODO: wire favoris API
  };

  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        "group flex flex-col rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 overflow-hidden",
        className,
      )}
      aria-label={`${product.name} — ${formatCurrency(product.price, product.currency)}`}
    >
      <div className="relative aspect-square bg-muted overflow-hidden">
        <Image
          src={product.images[0]?.url ?? "/images/placeholder-product.webp"}
          alt={product.images[0]?.alt ?? `Photo de ${product.name}`}
          fill
          className={cn(
            "object-cover transition-transform duration-500 group-hover:scale-105",
            outOfStock && "opacity-50",
          )}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {hasDiscount && (
          <span className="absolute top-2 left-2 inline-flex items-center rounded-full bg-danger text-danger-foreground text-[11px] font-semibold px-2 py-0.5 shadow-sm">
            -{discountPercent}%
          </span>
        )}

        <Button
          variant="secondary"
          size="icon-sm"
          className="absolute top-2 right-2 bg-background/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={handleFavorite}
          aria-label={`Ajouter ${product.name} aux favoris`}
        >
          <Heart className="size-3.5" aria-hidden="true" />
        </Button>

        {lowStock && (
          <span className="absolute bottom-2 left-2 inline-flex items-center rounded-full bg-warning/90 text-warning-foreground text-[10px] font-semibold px-2 py-0.5">
            Plus que {product.stock}
          </span>
        )}

        {outOfStock && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex items-center rounded-full bg-background/95 text-foreground text-xs font-semibold px-3 py-1 shadow-sm border">
              Rupture de stock
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1 p-3 flex-1">
        <p className="text-xs text-muted-foreground truncate">
          {product.vendor.name}
        </p>
        <h3 className="text-sm font-medium leading-tight line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        <div
          className="flex items-center gap-1 mt-0.5"
          aria-label={`Note : ${product.rating.toFixed(1)} sur 5 — ${product.reviewCount} avis`}
        >
          <Star
            className="size-3.5 fill-warning text-warning"
            aria-hidden="true"
          />
          <span className="text-xs font-medium">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>

        <div className="flex items-end justify-between mt-2 gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-base font-bold text-foreground">
              {formatCurrency(product.price, product.currency)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-muted-foreground line-through">
                {formatCurrency(product.compareAtPrice!, product.currency)}
              </span>
            )}
          </div>
          {!outOfStock && (
            <Button
              size="icon-sm"
              onClick={handleAddToCart}
              aria-label={`Ajouter ${product.name} au panier`}
              className="shrink-0"
            >
              <ShoppingCart className="size-3.5" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </Link>
  );
}
