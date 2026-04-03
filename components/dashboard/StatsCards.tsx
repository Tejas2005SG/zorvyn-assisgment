"use client";

import { useFinance } from "@/context/FinanceContext";
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/dashboard";
import { cn } from "@/lib/utils";

export function StatsCards() {
  const { stats } = useFinance();

  const formatTrend = (value: number): string => {
    const sign = value >= 0 ? "+" : "";
    return `${sign}${value.toFixed(1)}%`;
  };

  const cards = [
    { 
      label: "Total Balance", 
      value: stats.balance, 
      icon: Wallet, 
      trend: formatTrend(stats.trends.balance),
      detail: "Across treasury and operating accounts",
      isPositive: stats.trends.balance >= 0,
      color: "text-primary",
      bg: "bg-primary/10",
      glow: "bg-primary/20"
    },
    { 
      label: "Monthly Income", 
      value: stats.income, 
      icon: ArrowUpRight, 
      trend: formatTrend(stats.trends.income),
      detail: "Settled receipts this cycle",
      isPositive: stats.trends.income >= 0,
      color: "text-emerald-600",
      bg: "bg-emerald-500/10",
      glow: "bg-emerald-500/20"
    },
    { 
      label: "Monthly Expenses", 
      value: stats.expenses, 
      icon: ArrowDownRight, 
      trend: formatTrend(stats.trends.expenses),
      detail: "Controlled spending versus prior month",
      // For expenses, negative trend (spending less) is good
      isPositive: stats.trends.expenses <= 0,
      color: "text-rose-600",
      bg: "bg-rose-500/10",
      glow: "bg-rose-500/20"
    },
    { 
      label: "Monthly Savings", 
      value: stats.savings, 
      icon: TrendingUp, 
      trend: formatTrend(stats.trends.savings),
      detail: "Net cash retained this month",
      isPositive: stats.trends.savings >= 0,
      color: "text-violet-600",
      bg: "bg-violet-500/10",
      glow: "bg-violet-500/20"
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card 
          key={card.label} 
          className="relative overflow-hidden flex flex-col border-border/80 bg-card/95 h-full transition-all hover:shadow-lg hover:shadow-muted/20 group"
        >
          {/* Color-matched Powder Glow */}
          <div className={cn(
            "absolute -bottom-12 left-1/2 h-24 w-2/3 -translate-x-1/2 blur-[80px] pointer-events-none transition-all duration-700 group-hover:blur-[100px] group-hover:h-32 opacity-70",
            card.glow
          )} />
          
          <CardHeader className="relative z-10 space-y-4 pb-4">
            <div className="flex items-center justify-between gap-4">
              <div className={cn("flex h-11 w-11 items-center justify-center rounded-2xl transition-transform group-hover:scale-110", card.bg)}>
                <card.icon className={cn("h-5 w-5", card.color)} />
              </div>
              <Badge variant={card.isPositive ? "success" : "destructive"} className="gap-1">
                {card.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {card.trend}
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground font-medium">
                {card.label}
              </p>
              <CardTitle className="text-2xl sm:text-[1.75rem] font-bold tracking-tight">
                {formatCurrency(card.value)}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="relative z-10 flex flex-1 flex-col justify-between space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {card.detail}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
