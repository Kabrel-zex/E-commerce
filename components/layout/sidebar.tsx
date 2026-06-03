"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, User, Package, ShoppingCart, MapPin,
  Heart, Star, Bell, Shield, Warehouse, BarChart3,
  Percent, CreditCard, Settings, Users, Store,
  ShieldAlert, Rocket, ChevronLeft, MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useUIStore } from "@/stores/ui.store";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard, User, Package, ShoppingCart, MapPin,
  Heart, Star, Bell, Shield, Warehouse, BarChart3,
  Percent, CreditCard, Settings, Users, Store, ShieldAlert, Rocket, MessageSquare,
};

const accentStyles = {
  primary: {
    title: "text-primary",
    active: "bg-primary/10 text-primary",
    indicator: "bg-primary",
  },
  secondary: {
    title: "text-secondary",
    active: "bg-secondary/10 text-secondary",
    indicator: "bg-secondary",
  },
  accent: {
    title: "text-accent",
    active: "bg-accent/10 text-accent",
    indicator: "bg-accent",
  },
  error: {
    title: "text-error",
    active: "bg-error/10 text-error",
    indicator: "bg-error",
  },
} as const;

type AccentColor = keyof typeof accentStyles;

interface SidebarProps {
  title: string;
  items: { label: string; href: string; icon: string }[];
  accentColor?: AccentColor;
  upgradeCta?: { label: string; href: string };
}

export function Sidebar({ title, items, accentColor = "primary", upgradeCta }: SidebarProps) {
  const pathname = usePathname();
  const { isSidebarOpen, toggleSidebar } = useUIStore();
  const styles = accentStyles[accentColor];

  return (
    <aside
      className={cn(
        "sticky top-16 h-[calc(100vh-4rem)] bg-background border-r border-border transition-all duration-300 flex flex-col scrollbar-thin",
        isSidebarOpen ? "w-64" : "w-16"
      )}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-border">
        {isSidebarOpen && (
          <h2 className={cn("text-lg font-bold", styles.title)}>{title}</h2>
        )}
        <button
          type="button"
          onClick={toggleSidebar}
          className="inline-flex items-center justify-center size-7 rounded-md hover:bg-muted transition-colors"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={cn("size-4 transition-transform", !isSidebarOpen && "rotate-180")} aria-hidden="true" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {items.map((item) => {
          const IconComponent = iconMap[item.icon] || LayoutDashboard;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? styles.active
                  : "text-foreground/60 hover:text-foreground hover:bg-muted/70"
              )}
              title={!isSidebarOpen ? item.label : undefined}
            >
              {isActive && (
                <span className={cn("absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full", styles.indicator)} />
              )}
              <IconComponent className="w-5 h-5 shrink-0" />
              {isSidebarOpen && (
                <span className="truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade CTA */}
      {upgradeCta && isSidebarOpen && (
        <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <Rocket className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold">Passer Pro</span>
          </div>
          <p className="text-xs text-foreground/60 mb-3">
            Débloquez toutes les fonctionnalités avancées.
          </p>
          <Button size="sm" className="w-full" render={<Link href={upgradeCta.href} />}>
            {upgradeCta.label}
          </Button>
        </div>
      )}
    </aside>
  );
}
