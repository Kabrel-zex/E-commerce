"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { sellerNav } from "@/config/nav-sections";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      brand={{ name: "ShopConnect", tagline: "Espace vendeur" }}
      sections={sellerNav}
    >
      {children}
    </DashboardShell>
  );
}
