"use client";

import * as React from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar, type NavSection } from "./app-sidebar";
import { SiteHeader } from "./site-header";

interface DashboardShellProps {
  brand: { name: string; tagline?: string };
  sections: NavSection[];
  children: React.ReactNode;
  showSearch?: boolean;
}

/**
 * Standard shadcn dashboard layout used by /account, /seller, /admin, /b2b.
 * Wraps content with SidebarProvider, AppSidebar (sidebar-07 pattern) and
 * SiteHeader (breadcrumb + search + actions).
 */
export function DashboardShell({
  brand,
  sections,
  children,
  showSearch = true,
}: DashboardShellProps) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "16rem",
          "--header-height": "3.5rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar brand={brand} sections={sections} />
      <SidebarInset>
        <SiteHeader showSearch={showSearch} />
        <div className="flex flex-1 flex-col gap-4 p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
