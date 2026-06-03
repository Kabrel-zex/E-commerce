"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { accountNav } from "@/config/nav-sections";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      brand={{ name: "ShopConnect", tagline: "Mon compte" }}
      sections={accountNav}
    >
      {children}
    </DashboardShell>
  );
}
