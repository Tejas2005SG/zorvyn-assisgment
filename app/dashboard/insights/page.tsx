"use client";

import { Download, FileText, ShieldCheck } from "lucide-react";
import { toast } from "@/components/ui/sonner";

import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFinance } from "@/context/FinanceContext";
import { formatCompactCurrency, formatCurrency, getExpenseCategories, getTransactionMix } from "@/lib/dashboard";
import { exportInsightsReportToPDF, exportTransactionsToCSV } from "@/lib/export";

export default function InsightsPage() {
  const { stats, transactions } = useFinance();
  const mix = getTransactionMix(transactions);
  const expenseCategories = Object.entries(getExpenseCategories(transactions)).sort(
    (left, right) => right[1] - left[1]
  );
  const topCategory = expenseCategories[0];
  const categoryTotal = expenseCategories.reduce((total, [, amount]) => total + amount, 0);

  const savingsRate = stats.income ? Math.max((stats.savings / stats.income) * 100, 0) : 0;
  const completedCount = transactions.filter((tx) => tx.status === "Completed").length;
  const completionRate = transactions.length ? (completedCount / transactions.length) * 100 : 0;

  const handleExportReport = () => {
    exportInsightsReportToPDF({
      balance: stats.balance,
      savings: stats.savings,
      savingsRate,
      completionRate,
      growthRate: stats.trends.balance,
      completedCount,
      totalTransactions: transactions.length,
      topCategories: expenseCategories.slice(0, 5).map(([category, amount]) => ({
        category,
        amount,
        percentage: categoryTotal ? (amount / categoryTotal) * 100 : 0,
      })),
    });
    toast.success("Report exported", {
      description: "Insights report PDF has been downloaded.",
    });
  };

  const handleExportCSV = () => {
    exportTransactionsToCSV(transactions);
    toast.success("CSV exported", {
      description: `${transactions.length} transactions have been downloaded.`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Insights"
        badge="Executive analytics"
        title="Financial intelligence workspace"
        description="Structured analysis for operating efficiency, cash trajectory, and concentration risk."
        stats={[
          { label: "Savings", value: formatCurrency(stats.savings) },
          { label: "Largest spend", value: topCategory?.[0] ?? "No spend yet" },
          { label: "Pending items", value: String(mix.pending) },
        ]}
        actions={
          <div className="grid w-full gap-3 sm:w-72">
            <Card className="rounded-2xl border-border bg-background/75 min-w-0">
              <CardContent className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Savings rate
                  </p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {savingsRate.toFixed(1)}%
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
            <div className="flex flex-col gap-2">
              <Button className="gap-2 w-full justify-center" onClick={handleExportReport}>
                <FileText className="h-4 w-4" />
                Export report
              </Button>
              <Button 
                variant="outline" 
                className="gap-2 w-full justify-center border-emerald-500/20 bg-emerald-500/5 text-emerald-600 hover:bg-emerald-500/10 hover:text-emerald-700"
                onClick={handleExportCSV}
              >
                <Download className="h-4 w-4" />
                Export as CSV
              </Button>
            </div>
          </div>
        }
      />

      <div className="min-w-0">
        <InsightsPanel />
      </div>
    </div>
  );
}
