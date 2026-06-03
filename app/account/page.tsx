"use client";

import Link from "next/link";
import { Package, MapPin, Heart, Star, ShieldCheck, ArrowRight, Bell, RefreshCcw, User } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";

const QUICK_LINKS = [
  { label: "Mes commandes", href: "/account/orders", icon: Package },
  { label: "Mes adresses", href: "/account/addresses", icon: MapPin },
  { label: "Liste de souhaits", href: "/account/wishlist", icon: Heart },
  { label: "Mes avis", href: "/account/reviews", icon: Star },
  { label: "Notifications", href: "/account/notifications", icon: Bell },
  { label: "Retours", href: "/account/returns", icon: RefreshCcw },
  { label: "Mon profil", href: "/account/profile", icon: User },
  { label: "Sécurité", href: "/account/security", icon: ShieldCheck },
];

export default function AccountDashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Bonjour, {user?.firstName || "Utilisateur"} !
        </h1>
        <p className="text-foreground/50 mt-1">
          Bienvenue dans votre espace personnel ShopConnect.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Commandes", value: "12", change: "+2 ce mois" },
          { label: "En cours", value: "3", change: "En préparation" },
          { label: "Liste de souhaits", value: "8", change: "produits" },
          { label: "Avis donnés", value: "5", change: "ce mois" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
            <p className="text-xs text-foreground/50 uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs text-foreground/40">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <h2 className="text-lg font-semibold mb-4">Accès rapide</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {QUICK_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl bg-card text-card-foreground border hover:border-primary/30 hover:shadow-md transition-all p-4 flex flex-row items-center gap-4"
          >
            <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
              <link.icon className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-sm">{link.label}</h3>
            </div>
            <ArrowRight className="size-4 text-foreground/30" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
