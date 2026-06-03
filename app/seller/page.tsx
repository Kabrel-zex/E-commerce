"use client";

import Link from "next/link";
import {
    TrendingUp,
    Package,
    ShoppingCart,
    DollarSign,
    ArrowRight,
    Plus,
    BarChart3,
    Users,
    AlertCircle,
    CheckCircle,
    Clock,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const KPIS = [
    { label: "Ventes du mois", value: "4 250 000 FCFA", icon: DollarSign, bg: "bg-primary/10", color: "text-primary" },
    { label: "Produits actifs", value: "156", icon: Package, bg: "bg-info/10", color: "text-info" },
    { label: "Commandes en cours", value: "23", icon: ShoppingCart, bg: "bg-warning/10", color: "text-warning" },
    { label: "Taux de conversion", value: "3.8%", icon: TrendingUp, bg: "bg-success/10", color: "text-success" },
];

const QUICK_LINKS = [
    { label: "Mes produits", href: "/seller/products", icon: Package, desc: "Gérer votre catalogue" },
    { label: "Commandes", href: "/seller/orders", icon: ShoppingCart, desc: "Suivre et expédier" },
    { label: "Statistiques", href: "/seller/analytics", icon: BarChart3, desc: "Ventes et performances" },
    { label: "Paramètres", href: "/seller/settings", icon: Users, desc: "Profil et paiements" },
];

const RECENT_ORDERS = [
    { id: "CMD-4521", customer: "Jean Dupont", amount: "45 000 FCFA", status: "pending", date: "Il y a 2h" },
    { id: "CMD-4520", customer: "Marie Martin", amount: "120 000 FCFA", status: "shipped", date: "Il y a 5h" },
    { id: "CMD-4519", customer: "Pierre Bernard", amount: "78 500 FCFA", status: "delivered", date: "Hier" },
];

const STATUS_CONFIG = {
    pending: { label: "En attente", icon: Clock, color: "bg-warning/10 text-warning" },
    shipped: { label: "Expédié", icon: Package, color: "bg-info/10 text-info" },
    delivered: { label: "Livré", icon: CheckCircle, color: "bg-success/10 text-success" },
} as const;

export default function SellerDashboardPage() {
    const user = useAuthStore((s) => s.user);

    return (
        <div className="max-w-6xl space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">
                        Bonjour, {user?.firstName || "vendeur"} !
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Gérez votre boutique et suivez vos ventes sur ShopConnect.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" render={<Link href="/seller/products/new" />}>
                        <Plus className="size-4 mr-1" aria-hidden="true" />
                        Nouveau produit
                    </Button>
                    <Button size="sm" render={<Link href="/seller/orders" />}>
                        <ShoppingCart className="size-4 mr-1" aria-hidden="true" />
                        Commandes
                    </Button>
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {KPIS.map((kpi) => (
                    <div key={kpi.label} className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                        <div className="flex items-start gap-3">
                            <div className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${kpi.bg}`}>
                                <kpi.icon className={`size-5 ${kpi.color}`} aria-hidden="true" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground leading-tight">{kpi.label}</p>
                                <p className="font-bold mt-0.5 text-lg leading-tight">{kpi.value}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick links */}
            <div>
                <h2 className="text-lg font-semibold mb-4">Accès rapide</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {QUICK_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="group rounded-xl bg-card text-card-foreground border hover:border-primary/30 hover:shadow-md transition-all p-4 flex items-center gap-4"
                        >
                            <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                                <link.icon className="size-5 text-primary" aria-hidden="true" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-medium text-sm">{link.label}</h3>
                                <p className="text-xs text-muted-foreground truncate">{link.desc}</p>
                            </div>
                            <ArrowRight className="size-4 text-muted-foreground/40 group-hover:text-primary transition-colors shrink-0" aria-hidden="true" />
                        </Link>
                    ))}
                </div>
            </div>

            {/* Recent orders */}
            <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold flex items-center gap-2">
                        <ShoppingCart className="size-4 text-primary" aria-hidden="true" />
                        Dernières commandes
                    </h2>
                    <Link href="/seller/orders" className="text-xs text-primary hover:underline">
                        Tout voir
                    </Link>
                </div>
                <div className="space-y-3">
                    {RECENT_ORDERS.map((order) => {
                        const config = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG];
                        const StatusIcon = config.icon;
                        return (
                            <div
                                key={order.id}
                                className="flex items-center justify-between py-3 px-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`size-8 rounded-lg flex items-center justify-center ${config.color}`}>
                                        <StatusIcon className="size-4" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">{order.id}</p>
                                        <p className="text-xs text-muted-foreground">{order.customer}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium text-sm">{order.amount}</p>
                                    <p className="text-xs text-muted-foreground">{order.date}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Alerts */}
            <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                <h2 className="font-semibold flex items-center gap-2 mb-4">
                    <AlertCircle className="size-4 text-warning" aria-hidden="true" />
                    Actions requises
                </h2>
                <div className="space-y-3">
                    <div className="flex items-center justify-between py-3 px-4 rounded-lg bg-warning/5 border border-warning/20">
                        <div className="flex items-center gap-3">
                            <AlertCircle className="size-4 text-warning" aria-hidden="true" />
                            <div>
                                <p className="font-medium text-sm">Stock faible</p>
                                <p className="text-xs text-muted-foreground">3 produits en rupture de stock</p>
                            </div>
                        </div>
                        <Button size="sm" variant="outline" render={<Link href="/seller/products" />}>
                            Gérer
                        </Button>
                    </div>
                    <div className="flex items-center justify-between py-3 px-4 rounded-lg bg-info/5 border border-info/20">
                        <div className="flex items-center gap-3">
                            <Clock className="size-4 text-info" aria-hidden="true" />
                            <div>
                                <p className="font-medium text-sm">Commandes à expédier</p>
                                <p className="text-xs text-muted-foreground">5 commandes en attente d'expédition</p>
                            </div>
                        </div>
                        <Button size="sm" variant="outline" render={<Link href="/seller/orders" />}>
                            Voir
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
