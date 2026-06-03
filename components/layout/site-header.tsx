"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Bell, ShoppingCart } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList,
  BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/stores/cart.store";

const SEGMENT_LABELS: Record<string, string> = {
  account: "Mon compte",
  seller: "Vendeur",
  admin: "Admin",
  b2b: "B2B",
  shops: "Boutiques",
  products: "Produits",
  orders: "Commandes",
  inventory: "Stocks",
  analytics: "Analytics",
  promotions: "Promotions",
  payouts: "Paiements",
  settings: "Paramètres",
  notifications: "Notifications",
  security: "Sécurité",
  profile: "Profil",
  addresses: "Adresses",
  wishlist: "Favoris",
  reviews: "Avis",
  new: "Nouveau",
  edit: "Modifier",
  messages: "Messagerie",
  chatbot: "Assistant IA",
};

export function SiteHeader({ showSearch = true }: { showSearch?: boolean }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const cartCount = useCartStore((s) => s.itemCount());
  const [q, setQ] = React.useState("");

  const segments = pathname.split("/").filter(Boolean);
  const crumbs = segments.map((seg, i) => {
    const href = "/" + segments.slice(0, i + 1).join("/");
    const label = SEGMENT_LABELS[seg] ?? decodeURIComponent(seg);
    return { href, label };
  });

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className="bg-background sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b">
      <div className="flex w-full items-center gap-2 px-4 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 h-4" />

        <Breadcrumb className="hidden md:block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>Accueil</BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.map((c, i) => (
              <React.Fragment key={c.href}>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {i === crumbs.length - 1 ? (
                    <BreadcrumbPage>{c.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink render={<Link href={c.href} />}>
                      {c.label}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>

        <div className="ml-auto flex items-center gap-2">
          {showSearch && (
            <form onSubmit={onSearch} className="relative hidden md:block">
              <Search className="text-muted-foreground absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Rechercher…"
                className="w-64 pl-8"
              />
            </form>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            render={<Link href="/cart" aria-label="Panier" />}
          >
            <ShoppingCart className="size-4" />
            {cartCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 min-w-4 rounded-full px-1 text-[10px]">
                {cartCount}
              </Badge>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            render={<Link href="/account/notifications" aria-label="Notifications" />}
          >
            <Bell className="size-4" />
          </Button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
