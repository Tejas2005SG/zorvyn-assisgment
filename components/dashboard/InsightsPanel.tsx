"use client";

import { ArrowUpRight, Globe2, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

import { InsightsChart } from "@/components/dashboard/InsightsChart";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinance } from "@/context/FinanceContext";
import { formatCompactCurrency, formatCurrency, getBalanceTrend, getExpenseCategories } from "@/lib/dashboard";

export function InsightsPanel() {
  const { transactions, stats } = useFinance();

  const expenseCategories = Object.entries(getExpenseCategories(transactions)).sort(
    (left, right) => right[1] - left[1]
  );
  const topCategory = expenseCategories[0];
  const categoryTotal = expenseCategories.reduce((total, [, amount]) => total + amount, 0);
  const balanceTrend = getBalanceTrend(stats.balance, transactions);
  const savingsRate = stats.income ? Math.max((stats.savings / stats.income) * 100, 0) : 0;
  const completedCount = transactions.filter((transaction) => transaction.status === "Completed").length;
  const completionRate = transactions.length ? (completedCount / transactions.length) * 100 : 0;
  const lastBalance = balanceTrend[balanceTrend.length - 1]?.value ?? stats.balance;
  const previousBalance = balanceTrend[balanceTrend.length - 2]?.value ?? stats.balance;
  const growthRate = previousBalance ? ((lastBalance - previousBalance) / previousBalance) * 100 : 0;

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="rounded-3xl border-border/80 bg-card/95">
        <CardHeader className="gap-4 border-b border-border">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Forecasting</Badge>
                <Badge variant="success" className="whitespace-nowrap">Momentum {growthRate.toFixed(1)}%</Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:shrink-0">
                <div className="rounded-2xl border border-border bg-background/80 px-3 py-2.5 sm:px-4 sm:py-3 transition-colors hover:bg-background/95">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-muted-foreground leading-none">
                    Current balance
                  </p>
                  <p className="mt-1.5 text-sm sm:text-lg font-bold text-foreground">
                    {formatCompactCurrency(stats.balance)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-background/80 px-3 py-2.5 sm:px-4 sm:py-3 transition-colors hover:bg-background/95">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-muted-foreground leading-none">
                    Savings rate
                  </p>
                  <p className="mt-1.5 text-sm sm:text-lg font-bold text-foreground">
                    {savingsRate.toFixed(1)}%
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl border border-border bg-background/80 px-3 py-2.5 sm:col-span-1 sm:px-4 sm:py-3 transition-colors hover:bg-background/95">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-muted-foreground leading-none">
                    Completion rate
                  </p>
                  <p className="mt-1.5 text-sm sm:text-lg font-bold text-foreground">
                    {completionRate.toFixed(0)}%
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <CardTitle className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl whitespace-nowrap">Balance trajectory</CardTitle>
              <CardDescription className="max-w-none text-sm sm:text-base leading-relaxed">
                A seven-month view of cash position to help leadership track momentum and downside exposure.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <InsightsChart data={balanceTrend} />
        </CardContent>
      </Card>

      <div className="grid gap-6">
        <Card className="rounded-3xl border-border/80 bg-card/95">
          <CardHeader className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Expense mix</Badge>
              {topCategory ? <Badge variant="outline">{topCategory[0]} leading</Badge> : null}
            </div>
            <CardTitle>Spend concentration</CardTitle>
            <CardDescription>
              Category allocation shows where the largest controllable costs are accumulating.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {expenseCategories.slice(0, 5).map(([category, amount]) => {
              const width = categoryTotal ? (amount / categoryTotal) * 100 : 0;

              return (
                <div key={category} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-foreground">{category}</p>
                    <p className="text-sm text-muted-foreground">{formatCurrency(amount)}</p>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${Math.max(width, 6)}%` }}
                    />
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border border-border bg-muted/30 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                Executive note
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {topCategory
                  ? `${topCategory[0]} accounts for ${((topCategory[1] / Math.max(categoryTotal, 1)) * 100).toFixed(0)}% of tracked expense volume.`
                  : "Expense data will appear here once costs are logged."}
              </p>
            </div>
          </CardContent>
        </Card>

      </div>

      <Card className="xl:col-span-2 rounded-3xl border-border/80 bg-card/95 mt-6">
        <CardHeader className="space-y-2">
          <Badge variant="secondary" className="w-fit">Board brief</Badge>
          <CardTitle>Leadership takeaways</CardTitle>
          <CardDescription>
            A concise readout for finance and operations leadership.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                label: "Cash resilience",
                value: formatCompactCurrency(stats.balance),
                detail: "Current balance provides a strong cushion for controlled scaling.",
              },
              {
                label: "Top expense",
                value: topCategory ? topCategory[0] : "N/A",
                detail: "Best candidate for vendor review or policy optimization.",
              },
              {
                label: "Net contribution",
                value: formatCurrency(stats.savings),
                detail: "Positive savings indicates healthy spread between inflow and outflow.",
              },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:bg-background/90 group">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                  <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="mt-2 text-lg font-semibold text-foreground">{item.value}</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
