"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { b2bNav } from "@/config/nav-sections";

export default function B2BLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      brand={{ name: "ShopConnect", tagline: "Espace B2B" }}
      sections={b2bNav}
    >
      {children}
    </DashboardShell>
  );
}
