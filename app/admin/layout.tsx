"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { adminNav } from "@/config/nav-sections";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      brand={{ name: "ShopConnect", tagline: "Administration" }}
      sections={adminNav}
    >
      {children}
    </DashboardShell>
  );
}
