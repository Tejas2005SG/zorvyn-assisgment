"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  ChevronLeft,
  Home,
  LayoutDashboard,
  Moon,
  PanelLeftOpen,
  Phone,
  PieChart,
  Settings,
  ShieldCheck,
  Sun,
  Wallet,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: ArrowLeftRight, label: "Transactions", href: "/dashboard/transactions" },
  { icon: PieChart, label: "Insights", href: "/dashboard/insights" },
];

export function DashboardSidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm transition-opacity lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onCloseMobile}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-screen flex-col border-r border-sidebar-border bg-sidebar/95 backdrop-blur-xl transition-all duration-300",
          collapsed ? "w-20" : "w-60",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-center border-b border-sidebar-border px-4 py-5 h-[73px]">
          <Link href="/dashboard" className="flex items-center justify-center overflow-hidden" onClick={onCloseMobile}>
            {!collapsed ? (
              <img 
                src="/logo.png" 
                alt="Zorvyn" 
                className="h-10 w-auto object-contain" 
              />
            ) : (
              <img 
                src="/logo2.png" 
                alt="Z" 
                className="h-11 w-11 object-contain" 
              />
            )}
          </Link>
        </div>



        <nav className={cn("flex-1 space-y-1 px-4 py-5", collapsed && "px-3")}>
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={onCloseMobile}
                title={collapsed ? link.label : undefined}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors",
                  collapsed && "justify-center px-2",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <link.icon className="h-5 w-5 shrink-0" />
                <span className={cn("truncate", collapsed && "hidden")}>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className={cn("mt-auto px-4 pb-4 space-y-2", collapsed && "px-3")}>
          <Link
            href="/"
            title={collapsed ? "Return home" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              collapsed && "justify-center px-2"
            )}
          >
            <Home className="h-5 w-5 shrink-0" />
            <span className={cn(collapsed && "hidden")}>Return home</span>
          </Link>

          <div className="px-1 py-2">
            <Button 
              variant="outline" 
              className={cn(
                "w-full gap-2 border-primary/20 bg-primary/5 text-primary hover:bg-primary/10",
                collapsed ? "px-0 justify-center" : "px-4 justify-start"
              )}
              onClick={() => window.open('mailto:sales@zorvyn.com')}
            >
              <Phone className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Contact sales</span>}
            </Button>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Link
                href="/dashboard/settings"
                title={collapsed ? "Settings" : undefined}
                className={cn(
                  "flex flex-1 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  collapsed && "justify-center px-2"
                )}
              >
                <Settings className="h-5 w-5 shrink-0" />
                <span className={cn(collapsed && "hidden")}>Settings</span>
              </Link>
              
              {!collapsed && (
                <button
                  onClick={() => {
                    const isDark = document.documentElement.classList.contains("dark");
                    const newTheme = isDark ? "light" : "dark";
                    if (newTheme === "dark") {
                      document.documentElement.classList.add("dark");
                    } else {
                      document.documentElement.classList.remove("dark");
                    }
                    localStorage.setItem("theme", newTheme);
                    // Force a re-render if needed, but classList is direct
                    window.dispatchEvent(new Event("storage"));
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl transition-all hover:bg-sidebar-accent border border-transparent hover:border-sidebar-border"
                >
                  <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Toggle theme</span>
                </button>
              )}
            </div>
            
            <button
              onClick={() => {
                // Mock logout logic
                window.location.href = "/";
              }}
              title={collapsed ? "Logout" : undefined}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-500/10",
                collapsed && "justify-center px-2"
              )}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="shrink-0"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span className={cn(collapsed && "hidden")}>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
