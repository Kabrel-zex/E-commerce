"use client";

import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import {
  ArrowUpRight,
  DollarSign,
  Eye,
  Package,
  ShoppingCart,
  Store,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";

import { vendorApi } from "@/lib/api/vendor.api";
import { formatCurrency, formatCompactNumber } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// ── Fallback data (used before first API response) ────────────────────────
const MOCK_REVENUE = [
  { date: "Jan", revenue: 1200000, orders: 42 },
  { date: "Fév", revenue: 1850000, orders: 58 },
  { date: "Mar", revenue: 2100000, orders: 65 },
  { date: "Avr", revenue: 1750000, orders: 53 },
  { date: "Mai", revenue: 2400000, orders: 78 },
  { date: "Jun", revenue: 2900000, orders: 91 },
  { date: "Jul", revenue: 3200000, orders: 105 },
];

const MOCK_ORDER_STATUS = [
  { status: "Livrée", count: 245 },
  { status: "En cours", count: 82 },
  { status: "En attente", count: 34 },
  { status: "Annulée", count: 12 },
];

const MOCK_TRAFFIC = [
  { source: "Recherche", visits: 4520, percentage: 42 },
  { source: "Direct", visits: 2180, percentage: 20 },
  { source: "Réseaux sociaux", visits: 1940, percentage: 18 },
  { source: "Parrainage", visits: 1300, percentage: 12 },
  { source: "Email", visits: 860, percentage: 8 },
];

const MOCK_SHOPS = [
  {
    id: "s1",
    name: "Boutique Mode",
    slug: "mode",
    status: "ACTIVE" as const,
    productCount: 180,
    revenue: 7200000,
  },
  {
    id: "s2",
    name: "Tech Store",
    slug: "tech",
    status: "ACTIVE" as const,
    productCount: 95,
    revenue: 3800000,
  },
  {
    id: "s3",
    name: "Maison & Déco",
    slug: "maison",
    status: "PENDING_REVIEW" as const,
    productCount: 45,
    revenue: 1400000,
  },
];

const CHART_COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];
const STATUS_COLORS = ["#10b981", "#6366f1", "#f59e0b", "#ef4444"];

type ShopStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED" | "PENDING_REVIEW";

const SHOP_STATUS_META: Record<
  ShopStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  ACTIVE: { label: "Active", variant: "default" },
  INACTIVE: { label: "Inactive", variant: "outline" },
  SUSPENDED: { label: "Suspendue", variant: "destructive" },
  PENDING_REVIEW: { label: "En révision", variant: "secondary" },
};

type OrderStatus = "DELIVERED" | "SHIPPED" | "PROCESSING" | "PENDING";

const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  DELIVERED: { label: "Livrée", variant: "default" },
  SHIPPED: { label: "Expédiée", variant: "secondary" },
  PROCESSING: { label: "En cours", variant: "secondary" },
  PENDING: { label: "En attente", variant: "outline" },
};

export default function SellerDashboardPage() {
  const [selectedShop, setSelectedShop] = useState<string>("all");

  const { data: dashboard } = useSWR(
    ["vendor-dashboard", selectedShop],
    ([, shopId]: [string, string]) =>
      vendorApi
        .dashboard(shopId === "all" ? undefined : shopId)
        .then((r) => r.data),
  );

  const { data: shops } = useSWR(
    "vendor-shops",
    () => vendorApi.shops().then((r) => r.data.content),
  );

  const shopList = shops ?? MOCK_SHOPS;
  const revenueData = dashboard?.revenueChart ?? MOCK_REVENUE;
  const orderStatus = dashboard?.orderStatusBreakdown ?? MOCK_ORDER_STATUS;
  const traffic = dashboard?.trafficSources ?? MOCK_TRAFFIC;

  const activeShopName =
    selectedShop === "all"
      ? "Toutes les boutiques"
      : (shopList.find((s) => s.id === selectedShop)?.name ?? "—");

  const stats = [
    {
      label: "Revenu total",
      value: formatCurrency(dashboard?.totalRevenue ?? 12400000),
      change: dashboard?.revenueChange ?? 22,
      icon: DollarSign,
      tone: "text-emerald-600 bg-emerald-500/10",
    },
    {
      label: "Commandes",
      value: formatCompactNumber(dashboard?.totalOrders ?? 373),
      change: dashboard?.ordersChange ?? 15,
      icon: ShoppingCart,
      tone: "text-primary bg-primary/10",
    },
    {
      label: "Produits actifs",
      value: formatCompactNumber(dashboard?.totalProducts ?? 320),
      change: 8,
      icon: Package,
      tone: "text-violet-600 bg-violet-500/10",
    },
    {
      label: "Taux de conversion",
      value: `${dashboard?.conversionRate ?? 3.8}%`,
      change: 0.5,
      icon: Eye,
      tone: "text-amber-600 bg-amber-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header with shop selector */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Vue d&apos;ensemble</h1>
          <p className="text-muted-foreground text-sm">
            Performances de {activeShopName.toLowerCase()}
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" size="sm" className="gap-2">
                <Store className="size-4" />
                <span className="max-w-40 truncate">{activeShopName}</span>
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuItem onClick={() => setSelectedShop("all")}>
              Toutes les boutiques
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs">
              Mes boutiques
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {shopList.map((shop) => (
                <DropdownMenuItem
                  key={shop.id}
                  onClick={() => setSelectedShop(shop.id)}
                >
                  <span className="flex-1 truncate">{shop.name}</span>
                  <Badge
                    variant={
                      SHOP_STATUS_META[shop.status as ShopStatus]?.variant ??
                      "outline"
                    }
                    className="ml-2 text-[10px]"
                  >
                    {SHOP_STATUS_META[shop.status as ShopStatus]?.label ??
                      shop.status}
                  </Badge>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/seller/shops" />}>
              <Store className="size-4" /> Gérer les boutiques
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const positive = stat.change >= 0;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg",
                      stat.tone,
                    )}
                  >
                    <stat.icon className="size-4" />
                  </div>
                  <span
                    className={cn(
                      "flex items-center gap-1 text-xs font-semibold",
                      positive ? "text-emerald-600" : "text-destructive",
                    )}
                  >
                    {positive ? (
                      <TrendingUp className="size-3" aria-hidden />
                    ) : (
                      <TrendingDown className="size-3" aria-hidden />
                    )}
                    {positive ? "+" : ""}
                    {stat.change}%
                  </span>
                </div>
                <p className="mt-3 text-2xl font-bold">{stat.value}</p>
                <p className="text-muted-foreground text-xs">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Revenue & orders chart */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Revenus &amp; commandes</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1"
            render={<Link href="/seller/analytics" />}
          >
            Détails <ArrowUpRight className="size-3" />
          </Button>
        </CardHeader>
        <CardContent className="h-72 pl-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                opacity={0.4}
              />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="rev"
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                tickFormatter={(v: number) => `${(v / 1e6).toFixed(1)}M`}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="ord"
                orientation="right"
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                tickLine={false}
                axisLine={false}
              />
              <RechartsTooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid var(--border)",
                  background: "var(--popover)",
                  fontSize: 12,
                }}
                formatter={((value: number, name: string) =>
                  name === "Revenus"
                    ? formatCurrency(value)
                    : value) as never}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area
                yAxisId="rev"
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                fill="url(#gradRevenue)"
                strokeWidth={2}
                name="Revenus"
              />
              <Area
                yAxisId="ord"
                type="monotone"
                dataKey="orders"
                stroke="#10b981"
                fill="url(#gradOrders)"
                strokeWidth={2}
                name="Commandes"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Order status + traffic */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Répartition des commandes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                <PieChart>
                  <Pie
                    data={orderStatus}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="count"
                    nameKey="status"
                    label={(entry: { status?: string; percent?: number }) =>
                      `${entry.status ?? ""} ${((entry.percent ?? 0) * 100).toFixed(0)}%`
                    }
                  >
                    {orderStatus.map((_, i) => (
                      <Cell
                        key={i}
                        fill={STATUS_COLORS[i % STATUS_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {orderStatus.map((s, i) => (
                <span
                  key={s.status}
                  className="text-muted-foreground flex items-center gap-1.5 text-xs"
                >
                  <span
                    className="size-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        STATUS_COLORS[i % STATUS_COLORS.length],
                    }}
                  />
                  {s.status} ({s.count})
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sources de trafic</CardTitle>
          </CardHeader>
          <CardContent className="h-60">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <BarChart data={traffic} layout="vertical" margin={{ left: 8 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  opacity={0.4}
                />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="source"
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                  width={110}
                  tickLine={false}
                  axisLine={false}
                />
                <RechartsTooltip
                  formatter={((v: number) =>
                    `${v.toLocaleString()} visites`) as never}
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                    background: "var(--popover)",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="visits" radius={[0, 6, 6, 0]} barSize={20}>
                  {traffic.map((_, i) => (
                    <Cell
                      key={i}
                      fill={CHART_COLORS[i % CHART_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Shops overview */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Mes boutiques</h2>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1"
            render={<Link href="/seller/shops" />}
          >
            Gérer <ArrowUpRight className="size-3" />
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shopList.map((shop) => {
            const meta =
              SHOP_STATUS_META[shop.status as ShopStatus] ??
              SHOP_STATUS_META.INACTIVE;
            return (
              <Link
                key={shop.id}
                href={`/seller/shops/${shop.id}`}
                className="block"
              >
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
                        <Store className="size-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {shop.name}
                        </p>
                        <Badge
                          variant={meta.variant}
                          className="mt-0.5 text-[10px]"
                        >
                          {meta.label}
                        </Badge>
                      </div>
                    </div>
                    <Separator className="my-3" />
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-muted-foreground text-xs">Produits</p>
                        <p className="text-sm font-bold">{shop.productCount}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Revenu</p>
                        <p className="text-sm font-bold">
                          {formatCurrency(shop.revenue)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent orders table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Dernières commandes</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1"
            render={<Link href="/seller/orders" />}
          >
            Tout voir <ArrowUpRight className="size-3" />
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Commande</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Boutique</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(
                dashboard?.recentOrders ?? [
                  {
                    id: "1",
                    orderNumber: "#12045",
                    customerName: "Amadou K.",
                    total: 45000,
                    status: "DELIVERED" as const,
                    items: 3,
                    shopName: "Boutique Mode",
                    createdAt: "",
                  },
                  {
                    id: "2",
                    orderNumber: "#12044",
                    customerName: "Fatou D.",
                    total: 128000,
                    status: "SHIPPED" as const,
                    items: 1,
                    shopName: "Tech Store",
                    createdAt: "",
                  },
                  {
                    id: "3",
                    orderNumber: "#12043",
                    customerName: "Ibrahima S.",
                    total: 32500,
                    status: "PROCESSING" as const,
                    items: 2,
                    shopName: "Boutique Mode",
                    createdAt: "",
                  },
                  {
                    id: "4",
                    orderNumber: "#12042",
                    customerName: "Awa N.",
                    total: 67800,
                    status: "PENDING" as const,
                    items: 4,
                    shopName: "Maison & Déco",
                    createdAt: "",
                  },
                ]
              ).map((order) => {
                const meta =
                  ORDER_STATUS_META[order.status as OrderStatus] ??
                  ORDER_STATUS_META.PENDING;
                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">
                      {order.orderNumber}
                    </TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{order.shopName ?? "—"}</Badge>
                    </TableCell>
                    <TableCell className="font-semibold">
                      {formatCurrency(order.total)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={meta.variant}>{meta.label}</Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
