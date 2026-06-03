import type { NavSection } from "@/components/layout/app-sidebar";

/**
 * Centralised nav sections used by the shadcn AppSidebar.
 * Sections become collapsible groups in the sidebar (sidebar-07 pattern).
 */

export const accountNav: NavSection[] = [
  {
    label: "Compte",
    items: [
      { label: "Tableau de bord", href: "/account", icon: "LayoutDashboard" },

      { label: "Commandes", href: "/account/orders", icon: "Package" },
      { label: "Adresses", href: "/account/addresses", icon: "MapPin" },
    ],
  },
  {
    label: "Préférences",
    items: [
      { label: "Liste de souhaits", href: "/account/wishlist", icon: "Heart" },
      { label: "Avis", href: "/account/reviews", icon: "Star" },
      { label: "Notifications", href: "/account/notifications", icon: "Bell" },
      { label: "Sécurité", href: "/account/security", icon: "Shield" },
    ],
  },
];

export const sellerNav: NavSection[] = [
  {
    label: "Vue d'ensemble",
    items: [
      {
        label: "Dashboard",
        href: "/seller/dashboard",
        icon: "LayoutDashboard",
      },
      { label: "Analytics", href: "/seller/analytics", icon: "BarChart3" },
      { label: "Onboarding", href: "/seller/onboarding", icon: "Rocket" },
    ],
  },
  {
    label: "Catalogue",
    items: [
      { label: "Boutiques", href: "/seller/shops", icon: "Store" },
      { label: "Produits", href: "/seller/products", icon: "Package" },
      { label: "Stocks", href: "/seller/inventory", icon: "Warehouse" },
      { label: "Promotions", href: "/seller/promotions", icon: "Percent" },
      { label: "Prix IA", href: "/seller/ai-pricing", icon: "Sparkles" },
      { label: "Prix B2B", href: "/seller/b2b-pricing", icon: "TrendingUp" },
    ],
  },
  {
    label: "Opérations",
    items: [
      { label: "Commandes", href: "/seller/orders", icon: "ShoppingCart" },
      { label: "Paiements", href: "/seller/payouts", icon: "CreditCard" },
      { label: "Avis clients", href: "/seller/reviews", icon: "MessageSquare" },
    ],
  },
  {
    label: "Équipe",
    items: [{ label: "Membres", href: "/seller/members", icon: "Users" }],
  },
  {
    label: "Configuration",
    items: [
      { label: "Paramètres", href: "/seller/settings", icon: "Settings" },
    ],
  },
];

export const adminNav: NavSection[] = [
  {
    label: "Plateforme",
    items: [
      { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
      { label: "Analytics", href: "/admin/analytics", icon: "BarChart3" },
      { label: "Fraude", href: "/admin/fraud", icon: "ShieldAlert" },
    ],
  },
  {
    label: "Utilisateurs",
    items: [
      { label: "Utilisateurs", href: "/admin/users", icon: "Users" },
      { label: "Vendeurs", href: "/admin/vendors", icon: "Store" },
    ],
  },
  {
    label: "Contenu",
    items: [
      { label: "Produits", href: "/admin/products", icon: "Package" },
      { label: "Commandes", href: "/admin/orders", icon: "ShoppingCart" },
      { label: "Paramètres", href: "/admin/settings", icon: "Settings" },
    ],
  },
];

export const b2bNav: NavSection[] = [
  {
    label: "Espace B2B",
    items: [
      { label: "Tableau de bord", href: "/b2b", icon: "LayoutDashboard" },
      { label: "Catalogue", href: "/b2b/catalog", icon: "Package" },
      { label: "Commandes", href: "/b2b/orders", icon: "ShoppingCart" },
      { label: "Devis", href: "/b2b/quotes", icon: "Star" },
    ],
  },
  {
    label: "Finance & Équipe",
    items: [
      { label: "Factures", href: "/b2b/invoices", icon: "CreditCard" },
      { label: "Crédit", href: "/b2b/credit", icon: "BarChart3" },
      { label: "Équipe", href: "/b2b/team", icon: "Users" },
    ],
  },
];
