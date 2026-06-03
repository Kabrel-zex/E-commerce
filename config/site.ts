export const siteConfig = {
  name: "ShopConnect",
  description: "MarketSphere Pro — Plateforme E-Commerce B2B / B2C",
  url: process.env.NEXTAUTH_URL || "http://localhost:3000",
  ogImage: "/images/og-default.jpg",
  creator: "KabrelTech",
  keywords: ["e-commerce", "marketplace", "B2B", "B2C", "ShopConnect"],
  currency: "XOF",
  locale: "fr-FR",
  supportedLocales: ["fr-FR", "en-US"],
  supportedCurrencies: ["XOF", "EUR", "USD"],
};

export const navConfig = {
  store: [
    { label: "Accueil", href: "/" },

    { label: "Produits", href: "/products" },
    { label: "Devenir vendeur", href: "/register/vendor" },
  ],
  account: [
    { label: "Tableau de bord", href: "/account", icon: "LayoutDashboard" },
    { label: "Commandes", href: "/account/orders", icon: "Package" },
    { label: "Adresses", href: "/account/addresses", icon: "MapPin" },
    { label: "Liste de souhaits", href: "/account/wishlist", icon: "Heart" },
    { label: "Avis", href: "/account/reviews", icon: "Star" },
    { label: "Notifications", href: "/account/notifications", icon: "Bell" },
    { label: "Sécurité", href: "/account/security", icon: "Shield" },
  ],
  seller: [
    { label: "Dashboard", href: "/seller", icon: "LayoutDashboard" },
    { label: "Boutiques", href: "/seller/shops", icon: "Store" },
    { label: "Produits", href: "/seller/products", icon: "Package" },
    { label: "Commandes", href: "/seller/orders", icon: "ShoppingCart" },
    { label: "Stocks", href: "/seller/inventory", icon: "Warehouse" },
    { label: "Analytics", href: "/seller/analytics", icon: "BarChart3" },
    { label: "Promotions", href: "/seller/promotions", icon: "Percent" },
    { label: "Paiements", href: "/seller/payouts", icon: "CreditCard" },
    { label: "Paramètres", href: "/seller/settings", icon: "Settings" },
  ],
  admin: [
    { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
    { label: "Utilisateurs", href: "/admin/users", icon: "Users" },
    { label: "Vendeurs", href: "/admin/vendors", icon: "Store" },
    { label: "Produits", href: "/admin/products", icon: "Package" },
    { label: "Commandes", href: "/admin/orders", icon: "ShoppingCart" },
    { label: "Analytics", href: "/admin/analytics", icon: "BarChart3" },
    { label: "Fraude", href: "/admin/fraud", icon: "ShieldAlert" },
    { label: "Paramètres", href: "/admin/settings", icon: "Settings" },
  ],
};
