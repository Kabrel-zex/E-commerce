"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ShoppingCart,
  Heart,
  Share2,
  Star,
  Truck,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import { productsApi } from "@/lib/api/products.api";
import { useCartStore } from "@/stores/cart.store";
import { formatCurrency } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageBreadcrumb } from "@/components/layout/page-breadcrumb";
import { cn } from "@/lib/utils";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const addItem = useCartStore((s) => s.addItem);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => productsApi.detail(slug).then((r) => r.data),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-10 w-1/3 mt-4" />
            <Skeleton className="h-12 w-full mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Produit introuvable</h1>
        <p className="text-muted-foreground mt-2">
          Cette fiche n&apos;existe plus ou n&apos;est plus disponible.
        </p>
        <Button className="mt-6" render={<Link href="/products" />}>
          Retour aux produits
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: selectedVariant || product.id,
      productId: product.id,
      variantId: selectedVariant || undefined,
      name: product.name,
      image: product.images[0]?.url || "/images/placeholder-product.webp",
      price: product.price,
      quantity,
      maxQuantity: product.stock,
      vendorId: product.vendor.id,
      vendorName: product.vendor.name,
      sku: product.sku,
    });
  };

  const images =
    product.images.length > 0
      ? product.images
      : [
        {
          id: "placeholder",
          url: "/images/placeholder-product.webp",
          alt: product.name,
          position: 0,
        },
      ];

  const currentImage = images[selectedImage] ?? images[0]!;
  const inStock = product.stock > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageBreadcrumb
        className="mb-6"
        items={[
          { label: "Accueil", href: "/" },
          { label: "Produits", href: "/products" },
          { label: product.name },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square bg-muted rounded-2xl overflow-hidden group">
            <Image
              src={currentImage.url}
              alt={currentImage.alt ?? `Photo de ${product.name}`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {images.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  aria-label="Image précédente"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                  onClick={() =>
                    setSelectedImage(
                      (i) => (i - 1 + images.length) % images.length,
                    )
                  }
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  aria-label="Image suivante"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                  onClick={() =>
                    setSelectedImage((i) => (i + 1) % images.length)
                  }
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div
              role="tablist"
              aria-label="Galerie produit"
              className="flex gap-2 mt-3 overflow-x-auto"
            >
              {images.map((img, i) => (
                <button
                  key={img.id}
                  type="button"
                  role="tab"
                  aria-selected={i === selectedImage}
                  aria-label={`Voir image ${i + 1}`}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative size-16 rounded-lg overflow-hidden border-2 shrink-0 transition-colors",
                    i === selectedImage
                      ? "border-primary"
                      : "border-border hover:border-primary/50",
                  )}
                >
                  <Image
                    src={img.url}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <Link
            href={`/vendors/${product.vendor.slug}`}
            className="text-sm text-primary hover:underline"
          >
            {product.vendor.name}
          </Link>
          <h1 className="text-2xl lg:text-3xl font-bold mt-2">
            {product.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3 mt-3">
            <span
              className="flex items-center gap-1"
              aria-label={`Note ${product.rating.toFixed(1)} sur 5`}
            >
              <Star
                className="size-5 fill-warning text-warning"
                aria-hidden="true"
              />
              <span className="font-semibold">
                {product.rating.toFixed(1)}
              </span>
            </span>
            <span className="text-muted-foreground text-sm">
              ({product.reviewCount} avis)
            </span>
            <span
              className={cn(
                "inline-flex items-center rounded-full text-[11px] font-medium px-2 py-0.5 border",
                inStock
                  ? "bg-success/10 text-success border-success/20"
                  : "bg-danger/10 text-danger border-danger/20",
              )}
            >
              {inStock ? "En stock" : "Rupture de stock"}
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3 flex-wrap">
            <span className="text-3xl font-extrabold tabular-nums">
              {formatCurrency(product.price, product.currency)}
            </span>
            {product.compareAtPrice &&
              product.compareAtPrice > product.price && (
                <span className="text-lg text-muted-foreground line-through tabular-nums">
                  {formatCurrency(product.compareAtPrice, product.currency)}
                </span>
              )}
          </div>

          {/* Variants */}
          {product.variants.length > 0 && (
            <div className="mt-6 space-y-2">
              <p className="text-sm font-medium">Variantes</p>
              <div
                role="radiogroup"
                aria-label="Variante du produit"
                className="flex flex-wrap gap-2"
              >
                {product.variants.map((v) => {
                  const active = selectedVariant === v.id;
                  return (
                    <Button
                      key={v.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      size="sm"
                      variant={active ? "default" : "outline"}
                      onClick={() => setSelectedVariant(v.id)}
                    >
                      {v.name}
                    </Button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Add to cart */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Quantité"
              className="inline-flex items-center rounded-md border bg-background overflow-hidden"
            >
              <Button
                variant="ghost"
                size="icon-sm"
                className="rounded-none size-9"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Diminuer la quantité"
              >
                <Minus className="size-4" aria-hidden="true" />
              </Button>
              <span
                aria-live="polite"
                className="w-12 text-center text-sm font-medium tabular-nums"
              >
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                className="rounded-none size-9"
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
                disabled={quantity >= product.stock}
                aria-label="Augmenter la quantité"
              >
                <Plus className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={!inStock}
              className="flex-1 min-w-[180px]"
            >
              <ShoppingCart className="size-4" aria-hidden="true" />
              Ajouter au panier
            </Button>

            <Button
              size="icon"
              variant="outline"
              aria-label="Ajouter aux favoris"
            >
              <Heart className="size-4" aria-hidden="true" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Partager le produit"
            >
              <Share2 className="size-4" aria-hidden="true" />
            </Button>
          </div>

          {/* Trust badges */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Truck className="size-4 text-primary" aria-hidden="true" />
              Livraison estimée 3 à 7 jours
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck
                className="size-4 text-primary"
                aria-hidden="true"
              />
              Paiement sécurisé
            </div>
          </div>

          {/* Description */}
          <Accordion defaultValue={["description"]} className="mt-8">
            <AccordionItem value="description" className="border rounded-xl px-4">
              <AccordionTrigger className="text-base font-semibold">
                Description
              </AccordionTrigger>
              <AccordionContent className="text-sm text-foreground/80 leading-relaxed">
                {product.description}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
