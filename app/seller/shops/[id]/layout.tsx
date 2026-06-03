"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Dashboard", href: "" },
  { label: "Produits", href: "/products" },
  { label: "Commandes", href: "/orders" },
  { label: "Stocks", href: "/inventory" },
  { label: "Membres", href: "/members" },
  { label: "Analytics", href: "/analytics" },
  { label: "Paiements", href: "/payouts" },
  { label: "Avis", href: "/reviews" },
  { label: "Promotions", href: "/promotions" },
  { label: "Paramètres", href: "/settings" },
];

export default function ShopDetailLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { id } = useParams();
  const base = `/seller/shops/${id}`;

  return (
    <div className="space-y-6">
      <nav className="flex gap-1 overflow-x-auto border-b pb-1">
        {TABS.map((tab) => {
          const href = `${base}${tab.href}`;
          const active = pathname === href || (tab.href !== "" && pathname.startsWith(href));
          return (
            <Link
              key={tab.href}
              href={href}
              className={cn(
                "relative px-3 py-2 text-sm font-medium whitespace-nowrap rounded-t-md transition-colors",
                active ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              {tab.label}
              {active && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
            </Link>
          );
        })}
      </nav>
      <div>{children}</div>
    </div>
  );
}
