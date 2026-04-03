"use client";

import { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import { Bell, Menu, PanelLeftOpen, Search, X } from "lucide-react";
import { toast } from "@/components/ui/sonner";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function DashboardHeader({
  collapsed,
  onOpenMobileSidebar,
  onToggleDesktopSidebar,
}: {
  collapsed: boolean;
  onOpenMobileSidebar: () => void;
  onToggleDesktopSidebar: () => void;
}) {
  const { role, setRole, searchTerm, setSearchTerm, filteredTransactions, transactions } = useFinance();
  const [showNotifications, setShowNotifications] = useState(false);
  const hasActiveSearch = searchTerm.trim().length > 0;

  const notifications = [
    {
      id: 1,
      title: "New Transaction",
      description: "A transfer of $2,450.00 was received from Stripe.",
      time: "2m ago",
      type: "success"
    },
    {
      id: 2,
      title: "Reports Ready",
      description: "March monthly financial insights are now available.",
      time: "1h ago",
      type: "info"
    },
    {
      id: 3,
      title: "Security Alert",
      description: "Successfully enabled two-factor authentication.",
      time: "5h ago",
      type: "security"
    }
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onOpenMobileSidebar}
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:inline-flex transition-all duration-300 hover:bg-muted active:scale-95"
            onClick={onToggleDesktopSidebar}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <div className={cn(
              "transition-transform duration-500 ease-in-out",
              collapsed ? "rotate-180" : "rotate-0"
            )}>
              <PanelLeftOpen className="h-5 w-5 text-muted-foreground" />
            </div>
          </Button>

          <label className="relative hidden max-w-xs flex-1 items-center sm:flex">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={cn(
                "h-9 w-full rounded-xl border-border bg-muted/40 pl-9 pr-8 text-sm focus:bg-background transition-all",
                hasActiveSearch && "ring-2 ring-primary/20 border-primary/50"
              )}
            />
            {hasActiveSearch && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            {hasActiveSearch && (
              <span className="absolute -bottom-5 left-0 text-xs text-muted-foreground">
                {filteredTransactions.length} of {transactions.length} transactions
              </span>
            )}
          </label>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center rounded-xl border border-border bg-muted/70 p-1">
            {(["Admin", "Viewer"] as const).map((option) => (
              <Button
                key={option}
                variant="ghost"
                size="sm"
                onClick={() => {
                  if (role !== option) {
                    setRole(option);
                    toast.info(`Switched to ${option} mode`, {
                      description: option === "Admin" 
                        ? "You now have full access to add, edit, and delete transactions." 
                        : "You are now in view-only mode.",
                    });
                  }
                }}
                className={cn(
                  "h-8 rounded-lg px-3 text-xs font-medium transition-all sm:px-4",
                  role === option
                    ? "bg-background text-foreground shadow-sm hover:bg-background"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                {option}
              </Button>
            ))}
          </div>

          <div className="relative">
            <Button 
              variant="outline" 
              size="icon" 
              className={cn("relative h-9 w-9 transition-colors", showNotifications && "bg-muted")}
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell className="h-4 w-4" />
              {notifications.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-2 ring-background">
                  <span className="relative bottom-[0.5px]">{notifications.length}</span>
                </span>
              )}
            </Button>

            {showNotifications && (
              <>
                <div 
                  className="fixed inset-0 z-40 bg-transparent" 
                  onClick={() => setShowNotifications(false)}
                />
                <div className="absolute right-0 mt-3 w-80 z-50 origin-top-right overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  <div className="border-b border-border bg-muted/50 px-4 py-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold">Notifications</h3>
                      <button className="text-[10px] font-bold uppercase tracking-wider text-primary hover:underline">
                        Mark all as read
                      </button>
                    </div>
                  </div>
                  <div className="max-h-[350px] overflow-y-auto">
                    {notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        className="flex flex-col gap-1 border-b border-border/50 p-4 last:border-0 hover:bg-muted/30 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-foreground">{notif.title}</span>
                          <span className="text-[10px] text-muted-foreground">{notif.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {notif.description}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border bg-muted/20 p-2">
                    <button className="w-full rounded-lg py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
                      View all notifications
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <Separator orientation="vertical" className="hidden h-8 md:block" />

          <div className="flex items-center gap-3">
            <div className="hidden text-right md:block">
              <p className="text-sm font-semibold text-foreground leading-tight">Tejas</p>
              <p className="text-xs text-muted-foreground leading-tight">{role} access</p>
            </div>
            <Avatar initials="T" />
          </div>
        </div>
      </div>
    </header>
  );
}
