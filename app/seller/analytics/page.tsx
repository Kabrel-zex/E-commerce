"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Store, TrendingUp, ArrowUpRight } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency, formatCompactNumber } from "@/lib/utils/format";
import {
  ResponsiveContainer, BarChart, Bar, AreaChart, Area,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";

const REVENUE_DATA = [
  { month: "Jan", revenue: 420000, orders: 45 },
  { month: "Fév", revenue: 580000, orders: 62 },
  { month: "Mar", revenue: 610000, orders: 58 },
  { month: "Avr", revenue: 540000, orders: 51 },
  { month: "Mai", revenue: 720000, orders: 73 },
  { month: "Jun", revenue: 850000, orders: 89 },
  { month: "Jul", revenue: 940000, orders: 102 },
];

const CATEGORY_DATA = [
  { name: "Électronique", value: 35 },
  { name: "Mode", value: 25 },
  { name: "Maison", value: 20 },
  { name: "Beauté", value: 12 },
  { name: "Autres", value: 8 },
];

const MOCK_SHOP_PERF = [
  { shopName: "Boutique Mode", revenue: 7200000, orders: 245, conversionRate: 4.2 },
  { shopName: "Tech Store", revenue: 3800000, orders: 128, conversionRate: 3.1 },
  { shopName: "Maison & Déco", revenue: 1400000, orders: 56, conversionRate: 2.5 },
];

const MOCK_RADAR = [
  { metric: "Revenus", score: 85 },
  { metric: "Conversion", score: 72 },
  { metric: "Satisfaction", score: 90 },
  { metric: "Livraison", score: 78 },
  { metric: "Retours", score: 65 },
  { metric: "Croissance", score: 82 },
];

const COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6"];

type Period = "7d" | "30d" | "90d" | "6m" | "1y";

export default function SellerAnalyticsPage() {
  const [period, setPeriod] = useState<Period>("6m");

  const { data: analytics } = useQuery({
    queryKey: ["vendor-analytics", period],
    queryFn: () => vendorApi.analytics({ period }).then((r) => r.data),
  });

  const shopPerf = analytics?.shopPerformance ?? MOCK_SHOP_PERF;

  return (
    <div className="max-w-7xl space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <div className="inline-flex rounded-md border bg-muted/50 p-1">
          {(["7d", "30d", "90d", "6m", "1y"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${period === p ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
            >
              {p === "7d" ? "7J" : p === "30d" ? "30J" : p === "90d" ? "90J" : p === "6m" ? "6M" : "1A"}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Revenu total", value: formatCurrency(analytics?.revenue ?? 3720000) },
          { label: "Commandes", value: formatCompactNumber(analytics?.orders ?? 378) },
          { label: "Panier moyen", value: formatCurrency(analytics?.averageOrderValue ?? 9841) },
          { label: "Taux de conversion", value: `${analytics?.conversionRate ?? 3.2}%` },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className="text-xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue area + orders bar combo */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <h2 className="font-semibold mb-3">Revenus &amp; commandes mensuels</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <BarChart data={REVENUE_DATA}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0.5} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#00000014" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="rev" tick={{ fontSize: 11 }} tickFormatter={(v: number) => `${(v / 1e3).toFixed(0)}k`} />
              <YAxis yAxisId="ord" orientation="right" tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{ borderRadius: 12 }}
                formatter={(value: number, name: string) =>
                  name === "Revenus" ? formatCurrency(value) : value
                }
              />
              <Legend />
              <Bar yAxisId="rev" dataKey="revenue" fill="url(#barGrad)" radius={[6, 6, 0, 0]} name="Revenus" />
              <Bar yAxisId="ord" dataKey="orders" fill="#10b981" radius={[6, 6, 0, 0]} barSize={12} name="Commandes" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row: Category Donut + Performance Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category donut */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-3">Répartition par catégorie</h2>
          <div className="h-60 flex items-center">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <PieChart>
                <Pie
                  data={CATEGORY_DATA} cx="50%" cy="50%"
                  innerRadius={50} outerRadius={80}
                  paddingAngle={3} dataKey="value"
                  label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {CATEGORY_DATA.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-1">
            {CATEGORY_DATA.map((c, i) => (
              <span key={c.name} className="flex items-center gap-1.5 text-xs">
                <span className="size-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                {c.name}
              </span>
            ))}
          </div>
        </div>

        {/* Radar chart */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-3">Score de performance</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={MOCK_RADAR}>
                <PolarGrid stroke="#0000001a" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Shop performance comparison */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Performance par boutique</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr className="text-xs text-muted-foreground">
                <th className="text-left px-4 py-3 font-medium">Boutique</th>
                <th className="text-left px-4 py-3 font-medium">Revenu</th>
                <th className="text-left px-4 py-3 font-medium">Commandes</th>
                <th className="text-left px-4 py-3 font-medium">Conversion</th>
                <th className="text-left px-4 py-3 font-medium">Part du revenu</th>
              </tr>
            </thead>
            <tbody>
              {shopPerf.map((shop) => {
                const totalRev = shopPerf.reduce((s, sp) => s + sp.revenue, 0);
                const pct = totalRev > 0 ? ((shop.revenue / totalRev) * 100).toFixed(1) : "0";
                return (
                  <tr key={shop.shopName} className="hover:bg-muted/50 border-b last:border-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Store className="size-4 text-primary" aria-hidden="true" />
                        <span className="font-medium">{shop.shopName}</span>
                      </div>
                    </td>
                    <td className="font-semibold px-4 py-3">{formatCurrency(shop.revenue)}</td>
                    <td className="px-4 py-3">{shop.orders}</td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1 text-success text-sm">
                        <TrendingUp className="size-3" aria-hidden="true" /> {shop.conversionRate}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <progress className="w-20 h-2 rounded-full bg-muted" value={Number(pct)} max={100} />
                        <span className="text-xs text-muted-foreground/70">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
