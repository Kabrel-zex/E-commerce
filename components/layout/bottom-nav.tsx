"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ShoppingBag, Package, User } from "lucide-react";
import { useCartStore } from "@/stores/cart.store";
import { useAuthStore } from "@/stores/auth.store";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: typeof Home;
  matchPaths?: string[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Accueil", href: "/", icon: Home, matchPaths: ["/", "/home"] },
  { label: "Rechercher", href: "/products", icon: Search, matchPaths: ["/products", "/search", "/categories"] },
  { label: "Panier", href: "/cart", icon: ShoppingBag ,matchPaths:["/cart"]},
  { label: "Commandes", href: "/account/orders", icon: Package, matchPaths: ["/account/orders"] },
  { label: "Profil", href: "/account", icon: User, matchPaths: ["/account"] },
];

function isActive(pathname: string, item: NavItem): boolean {
  if (item.matchPaths) {
    return item.matchPaths.some((p) =>
      p === "/" ? pathname === "/" || pathname === "/home" : pathname.startsWith(p),
    );
  }
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

export function BottomNav() {
  const pathname = usePathname();
  const itemCount = useCartStore((s) => s.itemCount());
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <nav
      aria-label="Navigation principale mobile"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-md border-t pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="flex items-stretch justify-around">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item);
          const isCart = item.href === "/cart";
          const requiresAuth =
            item.href === "/account" || item.href === "/account/orders";
          const finalHref =
            requiresAuth && !isAuthenticated
              ? `/login?redirect=${encodeURIComponent(item.href)}`
              : item.href;

          return (
            <li key={item.href} className="flex-1">
              <Link
                href={finalHref}
                aria-current={active ? "page" : undefined}
                aria-label={
                  isCart && itemCount > 0
                    ? `${item.label} (${itemCount} article${itemCount > 1 ? "s" : ""})`
                    : item.label
                }
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 min-h-[56px] py-1.5 px-2 text-[10px] font-medium transition-colors relative",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="relative">
                  <item.icon
                    className="size-5"
                    aria-hidden="true"
                    strokeWidth={active ? 2.25 : 1.75}
                  />
                  {isCart && itemCount > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 bg-primary text-primary-foreground text-[9px] rounded-full flex items-center justify-center font-semibold leading-none"
                    >
                      {itemCount > 9 ? "9+" : itemCount}
                    </span>
                  )}
                </span>
                <span>{item.label}</span>
                {active && (
                  <span
                    className="absolute top-0 inset-x-4 h-0.5 bg-primary rounded-b-full"
                    aria-hidden="true"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
