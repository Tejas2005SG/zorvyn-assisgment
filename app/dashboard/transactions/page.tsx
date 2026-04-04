"use client";

import { Download } from "lucide-react";
import { toast } from "@/components/ui/sonner";

import { PageHeader } from "@/components/dashboard/PageHeader";
import { TransactionLedger } from "@/components/dashboard/TransactionLedger";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFinance } from "@/context/FinanceContext";
import { formatCurrency, getTransactionMix } from "@/lib/dashboard";
import { exportTransactionsToCSV } from "@/lib/export";

export default function TransactionsPage() {
  const { transactions } = useFinance();
  const mix = getTransactionMix(transactions);

  const handleExportCSV = () => {
    exportTransactionsToCSV(transactions);
    toast.success("CSV exported", {
      description: `${transactions.length} transactions have been downloaded.`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Transactions"
        badge="Operational ledger"
        title="Detailed cash movement ledger"
        description="Monitor every inflow, outflow, status, and payment rail with a more structured transaction workspace."
        stats={[
          { label: "Settled volume", value: formatCurrency(mix.income + mix.expense) },
          { label: "Pending queue", value: String(mix.pending) },
          { label: "Completed", value: `${mix.completed}` },
        ]}
        actions={
          <div className="flex w-full flex-col gap-3 sm:w-64">
            <Card className="rounded-2xl border-border bg-background/75 min-w-0">
              <CardContent className="p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Transaction count
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">{transactions.length}</p>
              </CardContent>
            </Card>
            <Button 
              variant="outline" 
              className="gap-2 w-full justify-center border-emerald-500/20 bg-emerald-500/5 text-emerald-600 hover:bg-emerald-500/10 hover:text-emerald-700"
              onClick={handleExportCSV}
            >
              <Download className="h-4 w-4" />
              Export as CSV
            </Button>
          </div>
        }
      />

      <div className="min-w-0">
        <TransactionLedger limit={20} />
      </div>
    </div>
  );
}
