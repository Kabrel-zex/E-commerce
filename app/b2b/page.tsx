"use client";

import Link from "next/link";
import {
    TrendingUp,
    ShoppingCart,
    FileText,
    CreditCard,
    ArrowRight,
    Package,
    Users,
    RefreshCcw,
    Plus,
    BarChart3,
    Building2,
    CheckCircle,
    AlertCircle,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";

const KPIS = [
    { label: "Volume d'achats (mois)", value: "2 450 000 FCFA", icon: TrendingUp, bg: "bg-primary/10", color: "text-primary" },
    { label: "Commandes en cours", value: "8", icon: ShoppingCart, bg: "bg-info/10", color: "text-info" },
    { label: "Devis en attente", value: "3", icon: FileText, bg: "bg-warning/10", color: "text-warning" },
    { label: "Crédit disponible", value: "5 000 000 FCFA", icon: CreditCard, bg: "bg-success/10", color: "text-success" },
];

const QUICK_LINKS = [
    { label: "Catalogue B2B", href: "/b2b/catalog", icon: Package, desc: "Parcourir les produits pro" },
    { label: "Mes commandes", href: "/b2b/orders", icon: ShoppingCart, desc: "Suivre et gérer les commandes" },
    { label: "Devis", href: "/b2b/quotes", icon: FileText, desc: "Demander et suivre vos devis" },
    { label: "Factures", href: "/b2b/invoices", icon: CreditCard, desc: "Historique et téléchargement" },
    { label: "Crédit B2B", href: "/b2b/credit", icon: BarChart3, desc: "Ligne de crédit et limites" },
    { label: "Équipe", href: "/b2b/team", icon: Users, desc: "Gérer les membres et droits" },
];

const RECENT_QUOTES = [
    { id: "DEV-4521", vendor: "Tech Solutions SARL", amount: "450 000 FCFA", status: "pending", date: "Il y a 2h" },
    { id: "DEV-4520", vendor: "Fashion House", amount: "1 200 000 FCFA", status: "approved", date: "Il y a 5h" },
    { id: "DEV-4519", vendor: "Electro Pro", amount: "785 000 FCFA", status: "pending", date: "Hier" },
];

const STATUS_CONFIG = {
    pending: { label: "En attente", icon: FileText, color: "bg-warning/10 text-warning" },
    approved: { label: "Approuvé", icon: CheckCircle, color: "bg-success/10 text-success" },
    rejected: { label: "Refusé", icon: AlertCircle, color: "bg-danger/10 text-danger" },
} as const;

export default function B2BHomePage() {
    const user = useAuthStore((s) => s.user);

    return (
        <div className="max-w-6xl space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">
                        Bonjour, {user?.firstName || "partenaire"} !
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Votre espace acheteur professionnel ShopConnect B2B.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" render={<Link href="/b2b/quotes/new" />}>
                        <Plus className="size-4 mr-1" aria-hidden="true" />
                        Nouveau devis
                    </Button>
                    <Button size="sm" render={<Link href="/b2b/orders/new" />}>
                        <ShoppingCart className="size-4 mr-1" aria-hidden="true" />
                        Commander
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
                {/* Recent quotes */}
                <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-semibold flex items-center gap-2">
                            <FileText className="size-4 text-primary" aria-hidden="true" />
                            Devis récents
                        </h2>
                        <Link href="/b2b/quotes" className="text-xs text-primary hover:underline">
                            Tout voir
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {RECENT_QUOTES.map((quote) => {
                            const config = STATUS_CONFIG[quote.status as keyof typeof STATUS_CONFIG];
                            const StatusIcon = config.icon;
                            return (
                                <div
                                    key={quote.id}
                                    className="flex items-center justify-between py-3 px-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`size-8 rounded-lg flex items-center justify-center ${config.color}`}>
                                            <StatusIcon className="size-4" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{quote.id}</p>
                                            <p className="text-xs text-muted-foreground">{quote.vendor}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-sm">{quote.amount}</p>
                                        <p className="text-xs text-muted-foreground">{quote.date}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Company profile summary */}
                <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-semibold flex items-center gap-2">
                            <Building2 className="size-4 text-primary" aria-hidden="true" />
                            Profil entreprise
                        </h2>
                        <Link href="/b2b/settings" className="text-xs text-primary hover:underline">
                            Modifier
                        </Link>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-muted/30">
                            <span className="text-sm text-muted-foreground">Entreprise</span>
                            <span className="text-sm font-medium">Ma Société SARL</span>
                        </div>
                        <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-muted/30">
                            <span className="text-sm text-muted-foreground">SIRET</span>
                            <span className="text-sm font-medium">123 456 789 00012</span>
                        </div>
                        <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-muted/30">
                            <span className="text-sm text-muted-foreground">Statut</span>
                            <span className="text-sm font-medium text-success">Vérifié</span>
                        </div>
                        <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-muted/30">
                            <span className="text-sm text-muted-foreground">Limite de crédit</span>
                            <span className="text-sm font-medium">5 000 000 FCFA</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recurring orders */}
            <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold flex items-center gap-2">
                        <RefreshCcw className="size-4 text-primary" aria-hidden="true" />
                        Commandes récurrentes
                    </h2>
                    <Link href="/b2b/recurring-orders" className="text-xs text-primary hover:underline">
                        Gérer
                    </Link>
                </div>
                <p className="text-sm text-muted-foreground text-center py-6">
                    Aucune commande récurrente configurée
                </p>
            </div>
        </div>
    );
}
