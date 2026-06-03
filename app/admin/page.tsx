"use client";

import Link from "next/link";
import {
    Users,
    Store,
    ShoppingCart,
    DollarSign,
    ArrowRight,
    Shield,
    AlertTriangle,
    CheckCircle,
    TrendingUp,
    Settings,
    FileText,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";

const KPIS = [
    { label: "Utilisateurs actifs", value: "12 458", icon: Users, bg: "bg-primary/10", color: "text-primary" },
    { label: "Vendeurs actifs", value: "342", icon: Store, bg: "bg-info/10", color: "text-info" },
    { label: "Commandes/jour", value: "1 234", icon: ShoppingCart, bg: "bg-warning/10", color: "text-warning" },
    { label: "Revenu du mois", value: "45.2M FCFA", icon: DollarSign, bg: "bg-success/10", color: "text-success" },
];

const QUICK_LINKS = [
    { label: "Utilisateurs", href: "/admin/users", icon: Users, desc: "Gérer les comptes utilisateurs" },
    { label: "Vendeurs", href: "/admin/vendors", icon: Store, desc: "Valider et gérer les vendeurs" },
    { label: "Modération", href: "/admin/moderation", icon: Shield, desc: "Signalements et contenu" },
    { label: "Commandes", href: "/admin/orders", icon: ShoppingCart, desc: "Surveillance des commandes" },
    { label: "Rapports", href: "/admin/reports", icon: FileText, desc: "Statistiques et analytics" },
    { label: "Système", href: "/admin/system", icon: Settings, desc: "Configuration et logs" },
];

const PENDING_VENDORS = [
    { id: "V-4521", name: "Tech Solutions SARL", date: "Il y a 2h", products: 12 },
    { id: "V-4520", name: "Fashion House", date: "Il y a 5h", products: 8 },
    { id: "V-4519", name: "Electro Pro", date: "Hier", products: 25 },
];

const ALERTS = [
    { type: "critical", title: "Spike de commandes", desc: "Anomalie détectée sur les paiements", count: 23 },
    { type: "warning", title: "Vendeurs en attente", desc: "3 vendeurs nécessitent validation", count: 3 },
    { type: "info", title: "Maintenance prévue", desc: "Mise à jour système dans 2h", count: 1 },
];

const ALERT_CONFIG = {
    critical: { bg: "bg-danger/5 border-danger/20", icon: AlertTriangle, color: "text-danger" },
    warning: { bg: "bg-warning/5 border-warning/20", icon: AlertTriangle, color: "text-warning" },
    info: { bg: "bg-info/5 border-info/20", icon: FileText, color: "text-info" },
} as const;

export default function AdminDashboardPage() {
    const user = useAuthStore((s) => s.user);

    return (
        <div className="max-w-7xl space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">
                        Panneau d'administration
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Surveillez et gérez la plateforme ShopConnect.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" render={<Link href="/admin/vendors" />}>
                        <Store className="size-4 mr-1" aria-hidden="true" />
                        Vendeurs
                    </Button>
                    <Button size="sm" render={<Link href="/admin/reports" />}>
                        <TrendingUp className="size-4 mr-1" aria-hidden="true" />
                        Rapports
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pending vendors */}
                <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-semibold flex items-center gap-2">
                            <Store className="size-4 text-primary" aria-hidden="true" />
                            Vendeurs en attente
                        </h2>
                        <Link href="/admin/vendors" className="text-xs text-primary hover:underline">
                            Tout voir
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {PENDING_VENDORS.map((vendor) => (
                            <div
                                key={vendor.id}
                                className="flex items-center justify-between py-3 px-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="size-8 bg-warning/10 rounded-lg flex items-center justify-center">
                                        <Store className="size-4 text-warning" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">{vendor.name}</p>
                                        <p className="text-xs text-muted-foreground">{vendor.id} • {vendor.products} produits</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <p className="text-xs text-muted-foreground">{vendor.date}</p>
                                    <Button size="sm" variant="outline">
                                        Valider
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Alerts */}
                <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-semibold flex items-center gap-2">
                            <AlertTriangle className="size-4 text-warning" aria-hidden="true" />
                            Alertes système
                        </h2>
                        <Link href="/admin/system" className="text-xs text-primary hover:underline">
                            Voir tout
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {ALERTS.map((alert) => {
                            const config = ALERT_CONFIG[alert.type];
                            const AlertIcon = config.icon;
                            return (
                                <div
                                    key={alert.title}
                                    className={`flex items-center justify-between py-3 px-4 rounded-lg border ${config.bg}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <AlertIcon className={`size-4 ${config.color}`} aria-hidden="true" />
                                        <div>
                                            <p className="font-medium text-sm">{alert.title}</p>
                                            <p className="text-xs text-muted-foreground">{alert.desc}</p>
                                        </div>
                                    </div>
                                    <div className={`px-2 py-1 rounded-md text-xs font-medium ${config.color} bg-current/10`}>
                                        {alert.count}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* System status */}
            <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                <h2 className="font-semibold flex items-center gap-2 mb-4">
                    <CheckCircle className="size-4 text-success" aria-hidden="true" />
                    État du système
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: "API Gateway", status: "Opérationnel", color: "text-success" },
                        { label: "Base de données", status: "Opérationnel", color: "text-success" },
                        { label: "Service email", status: "Opérationnel", color: "text-success" },
                        { label: "Service paiement", status: "Opérationnel", color: "text-success" },
                    ].map((service) => (
                        <div key={service.label} className="flex items-center justify-between py-2 px-3 rounded-lg bg-muted/30">
                            <span className="text-sm">{service.label}</span>
                            <span className={`text-xs font-medium ${service.color}`}>{service.status}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
