"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Bell,
  User,
  LogOut,
  ChevronDown,
  Store,
  Shield,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { useCartStore } from "@/stores/cart.store";
import { navConfig } from "@/config/site";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const itemCount = useCartStore((s) => s.itemCount());
  const setCartOpen = useCartStore((s) => s.setOpen);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const initials = `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase();

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 md:h-16 items-center justify-between gap-3">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="Accueil ShopConnect"
          >
            <div className="size-9 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                S
              </span>
            </div>
            <span className="text-lg font-bold hidden sm:block">
              ShopConnect
            </span>
          </Link>

          {/* Nav desktop */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Navigation principale"
          >
            {navConfig.store.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Search desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden lg:flex flex-1 max-w-md mx-2"
            role="search"
          >
            <div className="relative w-full">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                placeholder="Rechercher des produits…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9"
                aria-label="Rechercher"
              />
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />

            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => {
                setCartOpen(true);
                location.href = "/cart";
              }}
              aria-label={`Panier (${itemCount} article${itemCount > 1 ? "s" : ""})`}
            >
              <ShoppingCart className="size-4" />
              {itemCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center font-semibold"
                >
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Button>

            {isAuthenticated ? (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative hidden sm:inline-flex"
                  render={
                    <Link
                      href="/account/notifications"
                      aria-label="Notifications"
                    />
                  }
                >
                  <Bell className="size-4" />
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button variant="ghost" size="sm" className="gap-1.5">
                        <span className="size-7 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center">
                          {initials || <User className="size-3.5" />}
                        </span>
                        <span className="hidden sm:inline text-sm font-medium">
                          {user?.firstName}
                        </span>
                        <ChevronDown
                          className="size-3 opacity-60"
                          aria-hidden="true"
                        />
                      </Button>
                    }
                  />
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">
                        {user?.firstName} {user?.lastName}
                      </span>
                      <span className="text-xs text-muted-foreground font-normal truncate">
                        {user?.email}
                      </span>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      render={
                        <Link href="/account">
                          <User className="size-4" />
                          Mon compte
                        </Link>
                      }
                    />
                    {user?.role === "VENDOR" && (
                      <DropdownMenuItem
                        render={
                          <Link href="/seller">
                            <Store className="size-4" />
                            Espace vendeur
                          </Link>
                        }
                      />
                    )}
                    {(user?.role === "ADMIN" ||
                      user?.role === "SUPER_ADMIN") && (
                        <DropdownMenuItem
                          render={
                            <Link href="/admin">
                              <Shield className="size-4" />
                              Administration
                            </Link>
                          }
                        />
                      )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => logout()}
                      className="text-danger focus:text-danger"
                    >
                      <LogOut className="size-4" />
                      Se déconnecter
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center gap-1.5">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden sm:inline-flex"
                  render={<Link href="/login" />}
                >
                  Se connecter
                </Button>
                <Button size="sm" render={<Link href="/register" />}>
                  Créer un compte
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile search row */}
        <div className="lg:hidden pb-3">
          <form onSubmit={handleSearch} role="search">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                placeholder="Rechercher…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9"
                aria-label="Rechercher"
              />
            </div>
          </form>
        </div>
      </div>
    </header>
  );
}
