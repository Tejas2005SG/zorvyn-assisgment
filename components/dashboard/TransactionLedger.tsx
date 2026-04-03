"use client";

import Link from "next/link";
import { format } from "date-fns";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  Cpu,
  Landmark,
  Pencil,
  Plus,
  Trash2,
  UtensilsCrossed,
  WalletCards,
} from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/sonner";

import { AddTransactionModal } from "@/components/dashboard/AddTransactionModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useFinance, type Transaction } from "@/context/FinanceContext";
import { formatCurrency, getStatusTone, getTypeTone } from "@/lib/dashboard";
import { cn } from "@/lib/utils";

type TransactionFilter = "All" | "Income" | "Expense" | "Pending";

function getTransactionIcon(transaction: Transaction) {
  if (transaction.type === "Income") {
    return <ArrowUpRight className="h-4 w-4 text-emerald-600" />;
  }

  if (transaction.category === "Technology") {
    return <Cpu className="h-4 w-4 text-primary" />;
  }

  if (transaction.category === "Dining") {
    return <UtensilsCrossed className="h-4 w-4 text-amber-600" />;
  }

  if (transaction.category === "Consulting") {
    return <BriefcaseBusiness className="h-4 w-4 text-violet-600" />;
  }

  if (transaction.category === "Transfer") {
    return <Landmark className="h-4 w-4 text-sky-600" />;
  }

  return <WalletCards className="h-4 w-4 text-muted-foreground" />;
}

export function TransactionLedger({ limit = 5 }: { limit?: number }) {
  const { transactions, filteredTransactions, role, deleteTransaction, searchTerm } = useFinance();
  const [filter, setFilter] = useState<TransactionFilter>("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // Use filteredTransactions (from search) as the base, then apply local filters
  const baseTransactions = searchTerm.trim() ? filteredTransactions : transactions;
  
  const locallyFilteredTransactions = baseTransactions
    .filter((transaction) => {
      if (filter === "All") return true;
      if (filter === "Pending") return transaction.status === "Pending";
      return transaction.type === filter;
    })
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime());

  const visibleTransactions = locallyFilteredTransactions.slice(0, limit);
  const visibleVolume = visibleTransactions.reduce(
    (total, transaction) => total + Math.abs(transaction.amount),
    0
  );
  const pendingCount = locallyFilteredTransactions.filter(
    (transaction) => transaction.status === "Pending"
  ).length;

  const handleCreate = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const handleDelete = (transaction: Transaction) => {
    deleteTransaction(transaction.id);
    toast.success("Transaction deleted", {
      description: `${transaction.entity} has been removed from the ledger.`,
    });
  };

  return (
    <>
      <Card className="overflow-hidden rounded-3xl border-border/80 bg-card/95">
        <CardHeader className="gap-5 border-b border-border bg-gradient-to-r from-card via-card to-muted/20">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Ledger operations</Badge>
                <Badge variant="outline">
                  {visibleTransactions.length} of {locallyFilteredTransactions.length} visible
                </Badge>
                {searchTerm.trim() && (
                  <Badge variant="success">
                    Search: "{searchTerm}"
                  </Badge>
                )}
              </div>
              <div className="space-y-1">
                <CardTitle className="text-2xl sm:text-3xl">Transaction ledger</CardTitle>
                <CardDescription className="max-w-2xl">
                  Review cash movement, settlement status, and payment methods in one place.
                </CardDescription>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[480px]">
              <div className="rounded-2xl border border-border bg-background/80 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Visible volume
                </p>
                <p className="mt-1 text-lg font-semibold text-foreground">
                  {formatCurrency(visibleVolume)}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-background/80 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Pending queue
                </p>
                <p className="mt-1 text-lg font-semibold text-foreground">{pendingCount}</p>
              </div>
              <div className="flex items-center justify-end gap-2 rounded-2xl border border-border bg-background/80 p-2">
                {role === "Admin" ? (
                  <Button className="w-full gap-2" onClick={handleCreate}>
                    <Plus className="h-4 w-4" />
                    Add transaction
                  </Button>
                ) : (
                  <div className="w-full rounded-xl bg-muted px-4 py-2 text-center text-sm text-muted-foreground">
                    Viewer access
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-muted/50 p-1">
              {(["All", "Income", "Expense", "Pending"] as const).map((currentFilter) => (
                <Button
                  key={currentFilter}
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilter(currentFilter)}
                  className={cn(
                    "h-8 rounded-lg px-4 text-sm font-medium transition-all",
                    filter === currentFilter
                      ? "bg-background text-foreground shadow-sm hover:bg-background"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  {currentFilter}
                </Button>
              ))}
            </div>

            {limit < locallyFilteredTransactions.length ? (
              <Link
                href="/dashboard/transactions"
                className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                View full ledger
              </Link>
            ) : null}
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="hidden md:block">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-muted/30 text-left text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  <tr>
                    <th className="px-6 py-4 font-medium">Entity</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Method</th>
                    <th className="px-6 py-4 font-medium text-right">Amount</th>
                    {role === "Admin" ? (
                      <th className="px-6 py-4 font-medium text-right">Action</th>
                    ) : null}
                  </tr>
                </thead>
                <tbody>
                  {visibleTransactions.map((transaction, index) => {
                    const isIncome = transaction.type === "Income";

                    return (
                      <tr
                        key={transaction.id}
                        className={cn(
                          "border-b border-border/70 transition-colors hover:bg-muted/20",
                          index === visibleTransactions.length - 1 && "border-b-0"
                        )}
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-muted/40">
                              {getTransactionIcon(transaction)}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-foreground">
                                {transaction.entity}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                {transaction.category} • {format(new Date(transaction.date), "MMM dd, yyyy")}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <Badge variant={getStatusTone(transaction.status)}>
                            {transaction.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-5">
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-foreground">{transaction.method}</p>
                            <Badge variant={getTypeTone(transaction.type)}>{transaction.type}</Badge>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <p
                            className={cn(
                              "text-sm font-semibold",
                              isIncome ? "text-emerald-600" : "text-foreground"
                            )}
                          >
                            {isIncome ? "+" : "-"}
                            {formatCurrency(Math.abs(transaction.amount))}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">{transaction.id}</p>
                        </td>
                        {role === "Admin" ? (
                          <td className="px-6 py-5">
                            <div className="flex items-center justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEdit(transaction)}
                                aria-label={`Edit transaction ${transaction.id}`}
                              >
                                <Pencil className="h-4 w-4 text-muted-foreground" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete(transaction)}
                                aria-label={`Delete transaction ${transaction.id}`}
                              >
                                <Trash2 className="h-4 w-4 text-rose-600" />
                              </Button>
                            </div>
                          </td>
                        ) : null}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4 p-4 md:hidden">
            {visibleTransactions.map((transaction) => {
              const isIncome = transaction.type === "Income";

              return (
                <div
                  key={transaction.id}
                  className="rounded-2xl border border-border bg-background/70 p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-muted/40">
                        {getTransactionIcon(transaction)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{transaction.entity}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {transaction.category} • {format(new Date(transaction.date), "MMM dd")}
                        </p>
                      </div>
                    </div>
                    <Badge variant={getStatusTone(transaction.status)}>{transaction.status}</Badge>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                        Method
                      </p>
                      <p className="mt-1 text-sm text-foreground">{transaction.method}</p>
                    </div>
                    <div className="text-right">
                      <p
                        className={cn(
                          "text-sm font-semibold",
                          isIncome ? "text-emerald-600" : "text-foreground"
                        )}
                      >
                        {isIncome ? "+" : "-"}
                        {formatCurrency(Math.abs(transaction.amount))}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">{transaction.type}</p>
                    </div>
                  </div>

                  {role === "Admin" ? (
                    <div className="mt-4 flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(transaction)}
                      >
                        <Pencil className="h-4 w-4" />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-rose-600 hover:bg-rose-500/10 hover:text-rose-700"
                        onClick={() => handleDelete(transaction)}
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {visibleTransactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Clock3 className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">No transactions found</p>
                <p className="text-sm text-muted-foreground">
                  Adjust the filter or add a new ledger entry to continue.
                </p>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <AddTransactionModal
        key={editingTransaction?.id ?? "new-transaction"}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        transaction={editingTransaction}
      />
    </>
  );
}
