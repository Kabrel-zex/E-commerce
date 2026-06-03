"use client";

import { useState } from "react";
import useSWR from "swr";
import {
  Users, Store, Package, ShoppingCart, TrendingUp, TrendingDown,
  ShieldAlert, DollarSign, ArrowUpRight, Calendar,
} from "lucide-react";
import Link from "next/link";
import { adminApi } from "@/lib/api/admin.api";
import { formatCurrency, formatCompactNumber } from "@/lib/utils/format";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, ComposedChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import { Button } from "@/components/ui/button";

// ── Mock data ────────────────────────────────────────────────────────────────
const MOCK_REVENUE = [
  { month: "Jan", revenue: 42000000, users: 820, orders: 1450 },
  { month: "Fév", revenue: 58000000, users: 940, orders: 1820 },
  { month: "Mar", revenue: 61000000, users: 1050, orders: 2050 },
  { month: "Avr", revenue: 54000000, users: 980, orders: 1700 },
  { month: "Mai", revenue: 72000000, users: 1200, orders: 2380 },
  { month: "Jun", revenue: 85000000, users: 1340, orders: 2750 },
  { month: "Jul", revenue: 93000000, users: 1520, orders: 3020 },
  { month: "Aoû", revenue: 88000000, users: 1480, orders: 2910 },
];

const MOCK_VENDOR_DIST = [
  { name: "Mode", vendors: 320, shops: 480 },
  { name: "Électronique", vendors: 210, shops: 290 },
  { name: "Maison", vendors: 180, shops: 230 },
  { name: "Alimentation", vendors: 150, shops: 170 },
  { name: "Beauté", vendors: 120, shops: 160 },
  { name: "Sport", vendors: 90, shops: 110 },
];

const MOCK_USER_GROWTH = [
  { month: "Jan", buyers: 8200, vendors: 380, shops: 520 },
  { month: "Fév", buyers: 9100, vendors: 420, shops: 610 },
  { month: "Mar", buyers: 10200, vendors: 480, shops: 700 },
  { month: "Avr", buyers: 10800, vendors: 510, shops: 760 },
  { month: "Mai", buyers: 11600, vendors: 560, shops: 840 },
  { month: "Jun", buyers: 12450, vendors: 620, shops: 920 },
];

const MOCK_ORDER_STATUS = [
  { status: "Livrée", count: 5420 },
  { status: "En transit", count: 1820 },
  { status: "En cours", count: 980 },
  { status: "Annulée", count: 430 },
  { status: "Remboursée", count: 270 },
];

const STATUS_COLORS = ["#10b981", "#6366f1", "#f59e0b", "#ef4444", "#94a3b8"];
const CHART_COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

type Period = "7d" | "30d" | "90d" | "1y";

export default function AdminDashboardPage() {
  const [period, setPeriod] = useState<Period>("30d");

  const { data: analytics } = useSWR(
    ["admin-analytics", period],
    () => adminApi.analytics().then((r) => r.data),
  );

  const stats = [
    { label: "Utilisateurs", value: formatCompactNumber(12450), change: "+8%", positive: true, icon: Users, color: "bg-primary/10 text-primary", href: "/admin/users" },
    { label: "Vendeurs", value: formatCompactNumber(1230), change: "+12%", positive: true, icon: Store, color: "bg-secondary/10 text-secondary", href: "/admin/vendors" },
    { label: "Boutiques", value: formatCompactNumber(1840), change: "+18%", positive: true, icon: Store, color: "bg-accent/10 text-accent", href: "/admin/vendors" },
    { label: "Produits", value: formatCompactNumber(45670), change: "+5%", positive: true, icon: Package, color: "bg-info/10 text-info", href: "/admin/products" },
    { label: "Commandes", value: formatCompactNumber(8920), change: "+15%", positive: true, icon: ShoppingCart, color: "bg-warning/10 text-warning", href: "/admin/orders" },
    { label: "GMV", value: formatCurrency(2400000000), change: "+22%", positive: true, icon: DollarSign, color: "bg-success/10 text-success", href: "/admin/analytics" },
  ];

  return (
    <div className="max-w-7xl space-y-6 animate-fade-in">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Administration</h1>
          <p className="text-sm text-muted-foreground mt-1">Vue globale de la plateforme</p>
        </div>
        <div className="inline-flex rounded-md border bg-muted/50 p-1">
          {(["7d", "30d", "90d", "1y"] as Period[]).map((p) => (
            <Button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${period === p ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
            >
              {p === "7d" ? "7J" : p === "30d" ? "30J" : p === "90d" ? "90J" : "1A"}
            </Button>
          ))}
        </div>
      </div>

      {/* ── KPI Grid ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md transition-shadow p-4">
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="size-4" aria-hidden="true" />
              </div>
              <span className={`flex items-center gap-0.5 text-xs font-semibold ${stat.positive ? "text-success" : "text-destructive"}`}>
                {stat.positive ? <TrendingUp className="size-3" aria-hidden="true" /> : <TrendingDown className="size-3" aria-hidden="true" />}
                {stat.change}
              </span>
            </div>
            <p className="text-xl font-bold mt-2">{stat.value}</p>
            <p className="text-[11px] text-muted-foreground">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* ── Revenue + Orders Composed Chart ─────────────────────────────── */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold">Revenus &amp; commandes plateforme</h2>
          <Button variant="ghost" size="sm" render={<Link href="/admin/analytics" />} nativeButton={false}>
            Détails <ArrowUpRight className="size-3" aria-hidden="true" />
          </Button>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <ComposedChart data={MOCK_REVENUE}>
              <defs>
                <linearGradient id="admGradRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#00000014" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="rev" tick={{ fontSize: 11 }} tickFormatter={(v: number) => `${(v / 1e6).toFixed(0)}M`} />
              <YAxis yAxisId="ord" orientation="right" tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid #0000001a" }}
                formatter={(value: number, name: string) =>
                  name === "Revenus" ? formatCurrency(value) : value.toLocaleString()
                }
              />
              <Legend />
              <Area yAxisId="rev" type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#admGradRev)" strokeWidth={2} name="Revenus" />
              <Line yAxisId="ord" type="monotone" dataKey="orders" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} name="Commandes" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Row: User Growth + Order Status ──────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User growth stacked area */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-2">Croissance utilisateurs &amp; boutiques</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <AreaChart data={MOCK_USER_GROWTH}>
                <defs>
                  <linearGradient id="gradBuyers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradVendors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradShops" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#00000014" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Legend />
                <Area type="monotone" dataKey="buyers" stroke="#6366f1" fill="url(#gradBuyers)" strokeWidth={2} name="Acheteurs" />
                <Area type="monotone" dataKey="shops" stroke="#f59e0b" fill="url(#gradShops)" strokeWidth={2} name="Boutiques" />
                <Area type="monotone" dataKey="vendors" stroke="#10b981" fill="url(#gradVendors)" strokeWidth={2} name="Vendeurs" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order status donut */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-2">Répartition des commandes</h2>
          <div className="h-52 flex items-center">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <PieChart>
                <Pie
                  data={MOCK_ORDER_STATUS}
                  cx="50%" cy="50%"
                  innerRadius={50} outerRadius={80}
                  paddingAngle={3}
                  dataKey="count"
                  nameKey="status"
                >
                  {MOCK_ORDER_STATUS.map((_, i) => (
                    <Cell key={i} fill={STATUS_COLORS[i % STATUS_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-1">
            {MOCK_ORDER_STATUS.map((s, i) => (
              <span key={s.status} className="flex items-center gap-1.5 text-xs">
                <span className="size-2.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[i] }} />
                {s.status} ({formatCompactNumber(s.count)})
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Vendor distribution by category (horizontal bar) ─────────────── */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold">Vendeurs &amp; boutiques par catégorie</h2>
          <Button variant="ghost" size="sm" render={<Link href="/admin/vendors" />} nativeButton={false}>
            Voir tout <ArrowUpRight className="size-3" aria-hidden="true" />
          </Button>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <BarChart data={MOCK_VENDOR_DIST} layout="vertical" margin={{ left: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#00000014" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={90} />
              <Tooltip />
              <Legend />
              <Bar dataKey="vendors" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={14} name="Vendeurs" />
              <Bar dataKey="shops" fill="#10b981" radius={[0, 4, 4, 0]} barSize={14} name="Boutiques" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Quick actions ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "KYC en attente", count: 8, href: "/admin/vendors", badge: "bg-warning/10 text-warning", icon: Store },
          { label: "Produits à modérer", count: 15, href: "/admin/products", badge: "bg-info/10 text-info", icon: Package },
          { label: "Litiges ouverts", count: 3, href: "/admin/orders", badge: "bg-destructive/10 text-destructive", icon: ShoppingCart },
          { label: "Alertes fraude", count: 5, href: "/admin/fraud", badge: "bg-destructive/10 text-destructive", icon: ShieldAlert },
        ].map((action) => (
          <Link key={action.label} href={action.href} className="rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md transition-shadow p-4 flex flex-row items-center gap-3">
            <span className={`inline-flex items-center rounded-full text-xs font-bold px-2 py-0.5 ${action.badge}`}>{action.count}</span>
            <div className="flex-1">
              <p className="text-sm font-medium">{action.label}</p>
              <p className="text-xs text-muted-foreground">Action requise</p>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
