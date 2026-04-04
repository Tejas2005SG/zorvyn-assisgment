"use client";

import { ArrowUpRight, Download, FileText, ShieldCheck } from "lucide-react";
import { toast } from "@/components/ui/sonner";

import { BalanceTrendChart } from "@/components/dashboard/BalanceTrendChart";
import { ExpensePieChart } from "@/components/dashboard/ExpensePieChart";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { TransactionLedger } from "@/components/dashboard/TransactionLedger";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFinance } from "@/context/FinanceContext";
import { formatCompactCurrency, formatCurrency, getBalanceTrend, getExpenseCategories, getTransactionMix } from "@/lib/dashboard";
import { exportSnapshotToPDF, exportTransactionsToCSV } from "@/lib/export";

export default function DashboardPage() {
  const { role, stats, transactions } = useFinance();
  const mix = getTransactionMix(transactions);
  const expenseCategories = getExpenseCategories(transactions);
  const topCategory = Object.entries(expenseCategories).sort(
    (left, right) => right[1] - left[1]
  )[0];
  const trend = getBalanceTrend(stats.balance, transactions);

  const handleExportSnapshot = () => {
    exportSnapshotToPDF(stats);
    toast.success("PDF exported", {
      description: "Financial snapshot has been downloaded.",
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
        eyebrow="Overview"
        badge={role === "Admin" ? "Admin control plane" : "Viewer analytics"}
        title="Corporate finance command center"
        description="Real-time visibility into your organization's financial health and operations."
        stats={[
          { label: "Net savings", value: formatCurrency(stats.savings) },
          { label: "Pending items", value: String(mix.pending) },
          { label: "Top category", value: topCategory?.[0] ?? "No spend yet" },
        ]}
        actions={
          <div className="grid w-full gap-3 sm:w-72">
            <Card className="rounded-2xl border-border bg-background/75 min-w-0">
              <CardContent className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Treasury health
                  </p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {formatCompactCurrency(stats.balance)}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
            <div className="flex flex-col gap-2">
              <Button className="gap-2 w-full justify-center" onClick={handleExportSnapshot}>
                <FileText className="h-4 w-4" />
                Export snapshot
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

      <StatsCards />

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0">
          <BalanceTrendChart data={trend} />
        </div>
        <div className="min-w-0">
          <ExpensePieChart categories={expenseCategories} totalExpenses={mix.expense} />
        </div>
      </div>

      <div className="min-w-0">
        <TransactionLedger limit={5} />
      </div>
    </div>
  );
}
