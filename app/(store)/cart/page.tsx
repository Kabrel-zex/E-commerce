"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/cart.store";
import { formatCurrency } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/ui/empty-state";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, getSummary } =
    useCartStore();
  const summary = getSummary();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Ton panier est vide"
          description="Découvre nos produits et ajoute-les à ton panier."
          action={{
            label: "Découvrir les produits",
            href: "/products",
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <h1 className="text-2xl md:text-3xl font-bold">
          Panier{" "}
          <span className="text-muted-foreground font-normal">
            ({summary.itemCount})
          </span>
        </h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearCart}
          className="text-danger hover:text-danger hover:bg-danger/10"
        >
          <Trash2 className="size-4" aria-hidden="true" /> Vider le panier
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const lineTotal = item.price * item.quantity;
            return (
              <article
                key={`${item.productId}-${item.variantId ?? "default"}`}
                className="flex gap-3 sm:gap-4 rounded-xl bg-card text-card-foreground border shadow-sm p-3 sm:p-4"
              >
                <Link
                  href={`/products/${item.productId}`}
                  className="relative size-24 sm:size-28 shrink-0 rounded-lg overflow-hidden bg-muted"
                  aria-label={`Voir ${item.name}`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </Link>

                <div className="flex flex-col flex-1 min-w-0 gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground truncate">
                        {item.vendorName}
                      </p>
                      <h2 className="font-medium text-sm leading-tight line-clamp-2">
                        <Link
                          href={`/products/${item.productId}`}
                          className="hover:text-primary transition-colors"
                        >
                          {item.name}
                        </Link>
                      </h2>
                      {item.variantLabel && (
                        <span className="inline-flex items-center rounded-md bg-muted text-muted-foreground text-[11px] font-medium px-1.5 py-0.5 mt-1">
                          {item.variantLabel}
                        </span>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() =>
                        removeItem(item.productId, item.variantId)
                      }
                      aria-label={`Retirer ${item.name} du panier`}
                      className="text-muted-foreground hover:text-danger hover:bg-danger/10 shrink-0"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between mt-auto gap-2">
                    <div
                      role="group"
                      aria-label={`Quantité de ${item.name}`}
                      className="inline-flex items-center rounded-md border bg-background overflow-hidden"
                    >
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="rounded-none size-8"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity - 1,
                            item.variantId,
                          )
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Diminuer la quantité"
                      >
                        <Minus className="size-3.5" aria-hidden="true" />
                      </Button>
                      <span
                        aria-live="polite"
                        className="w-10 text-center text-sm font-medium tabular-nums"
                      >
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="rounded-none size-8"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity + 1,
                            item.variantId,
                          )
                        }
                        disabled={item.quantity >= item.maxQuantity}
                        aria-label="Augmenter la quantité"
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                    <span className="font-bold text-foreground tabular-nums">
                      {formatCurrency(lineTotal)}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Summary */}
        <aside className="lg:col-span-1" aria-label="Récapitulatif de commande">
          <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5 sticky top-20">
            <h2 className="text-lg font-semibold">Récapitulatif</h2>
            <dl className="space-y-3 mt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Sous-total</dt>
                <dd className="tabular-nums">
                  {formatCurrency(summary.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Livraison</dt>
                <dd className="text-success">Calculée à l&apos;étape suivante</dd>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between text-base font-bold">
                <dt>Total</dt>
                <dd className="text-primary tabular-nums">
                  {formatCurrency(summary.subtotal)}
                </dd>
              </div>
            </dl>

            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              aria-label="Code promotionnel"
              className="flex gap-2 mt-5"
            >
              <Input
                type="text"
                placeholder="Code promo"
                aria-label="Code promotionnel"
                className="h-9 flex-1"
              />
              <Button type="submit" size="default" variant="secondary">
                Appliquer
              </Button>
            </form>

            <Button
              size="lg"
              className="w-full mt-5"
              render={<Link href="/checkout/address" />}
            >
              Passer commande <ArrowRight className="size-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="w-full mt-1"
              render={<Link href="/products" />}
            >
              Continuer les achats
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
