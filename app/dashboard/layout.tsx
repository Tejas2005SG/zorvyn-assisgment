"use client";

import { useEffect, useState } from "react";

import { DashboardHeader } from "@/components/dashboard/Header";
import { DashboardSidebar } from "@/components/dashboard/Sidebar";
import { FinanceProvider } from "@/context/FinanceContext";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return localStorage.getItem("dashboard_sidebar_collapsed") === "true";
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("dashboard_sidebar_collapsed", String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  return (
    <FinanceProvider>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(89,115,255,0.10),transparent_22%),linear-gradient(to_bottom,var(--background),var(--background))] text-foreground">
        <DashboardSidebar
          collapsed={sidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          onToggleCollapse={() => setSidebarCollapsed((current) => !current)}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

          <main
            className={cn(
              "flex min-h-screen flex-col transition-[padding-left] duration-300",
              sidebarCollapsed ? "lg:pl-20" : "lg:pl-60"
            )}
          >
          <DashboardHeader
            collapsed={sidebarCollapsed}
            onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
            onToggleDesktopSidebar={() => setSidebarCollapsed((current) => !current)}
          />
          <div className="flex flex-1 flex-col overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mx-auto flex w-full max-w-[1480px] flex-1 flex-col">
              {children}
            </div>
          </div>
        </main>
      </div>
    </FinanceProvider>
  );
}
