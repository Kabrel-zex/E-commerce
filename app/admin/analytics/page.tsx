"use client";

import { useState } from "react";
import { TrendingUp, TrendingDown, Users, ShoppingCart, DollarSign, Package, Store } from "lucide-react";
import { formatCurrency, formatCompactNumber } from "@/lib/utils/format";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  ComposedChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";

const MONTHLY_REVENUE = [
  { month: "Jan", revenue: 32000000, commissions: 4800000 },
  { month: "Fév", revenue: 38000000, commissions: 5700000 },
  { month: "Mar", revenue: 42000000, commissions: 6300000 },
  { month: "Avr", revenue: 39000000, commissions: 5850000 },
  { month: "Mai", revenue: 51000000, commissions: 7650000 },
  { month: "Jun", revenue: 58000000, commissions: 8700000 },
  { month: "Jul", revenue: 62000000, commissions: 9300000 },
  { month: "Aoû", revenue: 55000000, commissions: 8250000 },
  { month: "Sep", revenue: 67000000, commissions: 10050000 },
  { month: "Oct", revenue: 71000000, commissions: 10650000 },
  { month: "Nov", revenue: 84000000, commissions: 12600000 },
  { month: "Déc", revenue: 95000000, commissions: 14250000 },
];

const DAILY_ORDERS = [
  { day: "Lun", orders: 420, delivered: 380 },
  { day: "Mar", orders: 510, delivered: 465 },
  { day: "Mer", orders: 480, delivered: 430 },
  { day: "Jeu", orders: 530, delivered: 490 },
  { day: "Ven", orders: 620, delivered: 560 },
  { day: "Sam", orders: 750, delivered: 680 },
  { day: "Dim", orders: 580, delivered: 520 },
];

const SHOP_DISTRIBUTION = [
  { name: "1 boutique", value: 520 },
  { name: "2 boutiques", value: 340 },
  { name: "3 boutiques", value: 180 },
  { name: "4+ boutiques", value: 90 },
];

const TOP_VENDORS = [
  { name: "AfriMode", shops: 4, revenue: 12500000, orders: 890, growth: 28 },
  { name: "TechZone", shops: 2, revenue: 9800000, orders: 650, growth: 15 },
  { name: "MaisonPro", shops: 3, revenue: 7200000, orders: 480, growth: 22 },
  { name: "BeautyPlus", shops: 1, revenue: 5600000, orders: 420, growth: -3 },
  { name: "SportMax", shops: 2, revenue: 4300000, orders: 310, growth: 12 },
];

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

const KPIS = [
  { label: "Chiffre d'affaires", value: formatCurrency(694000000), change: "+12%", positive: true, icon: DollarSign, color: "bg-success/10 text-success" },
  { label: "Commandes", value: formatCompactNumber(3456), change: "+8%", positive: true, icon: ShoppingCart, color: "bg-primary/10 text-primary" },
  { label: "Utilisateurs", value: formatCompactNumber(12890), change: "+15%", positive: true, icon: Users, color: "bg-info/10 text-info" },
  { label: "Vendeurs actifs", value: "1 130", change: "+5%", positive: true, icon: Store, color: "bg-warning/10 text-warning" },
  { label: "Boutiques", value: formatCompactNumber(1840), change: "+18%", positive: true, icon: Store, color: "bg-secondary/10 text-secondary" },
  { label: "Taux conversion", value: "3.2%", change: "+0.4%", positive: true, icon: TrendingUp, color: "bg-accent/10 text-accent" },
];

type Period = "7d" | "30d" | "90d" | "1y";

export default function AdminAnalyticsPage() {
  const [period, setPeriod] = useState<Period>("1y");

  return (
    <div className="max-w-7xl space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Analytiques plateforme</h1>
        <div className="inline-flex rounded-md border bg-muted/50 p-1">
          {(["7d", "30d", "90d", "1y"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${period === p ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
            >
              {p === "7d" ? "7J" : p === "30d" ? "30J" : p === "90d" ? "90J" : "1A"}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {KPIS.map((kpi) => (
          <div key={kpi.label} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-lg ${kpi.color}`}>
                <kpi.icon className="size-4" aria-hidden="true" />
              </div>
              <span className={`flex items-center gap-0.5 text-xs font-semibold ${kpi.positive ? "text-success" : "text-destructive"}`}>
                {kpi.positive ? <TrendingUp className="size-3" aria-hidden="true" /> : <TrendingDown className="size-3" aria-hidden="true" />}
                {kpi.change}
              </span>
            </div>
            <p className="text-lg font-bold mt-2">{kpi.value}</p>
            <p className="text-[11px] text-muted-foreground">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Revenue + Commissions (Composed) */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <h2 className="font-semibold mb-3">Revenus &amp; commissions mensuels</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <ComposedChart data={MONTHLY_REVENUE}>
              <defs>
                <linearGradient id="gradAdmRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#00000014" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v: number) => `${(v / 1e6).toFixed(0)}M`} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid #0000001a" }}
                formatter={(value: number, name: string) => formatCurrency(value)}
              />
              <Legend />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#gradAdmRev)" strokeWidth={2} name="GMV" />
              <Line type="monotone" dataKey="commissions" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} name="Commissions" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily orders */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-3">Commandes par jour</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <BarChart data={DAILY_ORDERS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#00000014" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Legend />
                <Bar dataKey="orders" fill="#6366f1" radius={[4, 4, 0, 0]} name="Total" />
                <Bar dataKey="delivered" fill="#10b981" radius={[4, 4, 0, 0]} name="Livrées" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Shop distribution per vendor */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-3">Boutiques par vendeur</h2>
          <div className="h-52 flex items-center">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <PieChart>
                <Pie
                  data={SHOP_DISTRIBUTION} cx="50%" cy="50%"
                  innerRadius={45} outerRadius={75}
                  paddingAngle={4} dataKey="value"
                  label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {SHOP_DISTRIBUTION.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-1">
            {SHOP_DISTRIBUTION.map((s, i) => (
              <span key={s.name} className="flex items-center gap-1.5 text-xs">
                <span className="size-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                {s.name} ({s.value})
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Top vendors table */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <h2 className="font-semibold mb-3">Top vendeurs</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr className="text-xs text-muted-foreground">
                <th className="text-left px-4 py-3 font-medium">Vendeur</th>
                <th className="text-left px-4 py-3 font-medium">Boutiques</th>
                <th className="text-left px-4 py-3 font-medium">Revenu</th>
                <th className="text-left px-4 py-3 font-medium">Commandes</th>
                <th className="text-left px-4 py-3 font-medium">Croissance</th>
              </tr>
            </thead>
            <tbody>
              {TOP_VENDORS.map((v) => (
                <tr key={v.name} className="hover:bg-muted/50 border-b last:border-0">
                  <td className="font-medium px-4 py-3">{v.name}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full bg-muted/10 text-muted-foreground text-xs font-medium px-2 py-0.5 gap-1">
                      <Store className="size-3" aria-hidden="true" /> {v.shops}
                    </span>
                  </td>
                  <td className="font-semibold px-4 py-3">{formatCurrency(v.revenue)}</td>
                  <td className="px-4 py-3">{v.orders}</td>
                  <td className="px-4 py-3">
                    <span className={`flex items-center gap-1 text-xs font-semibold ${v.growth >= 0 ? "text-success" : "text-destructive"}`}>
                      {v.growth >= 0 ? <TrendingUp className="size-3" aria-hidden="true" /> : <TrendingDown className="size-3" aria-hidden="true" />}
                      {v.growth >= 0 ? "+" : ""}{v.growth}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
