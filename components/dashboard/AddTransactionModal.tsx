"use client";

import { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import { Pencil, Plus, X } from "lucide-react";
import { toast } from "@/components/ui/sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Transaction } from "@/context/FinanceContext";
import { formatCurrency } from "@/lib/dashboard";

const categories = ["Technology", "Consulting", "Subscription", "Dining", "Transfer"];
const methods = ["Debit Card", "Credit Card", "ACH Transfer", "Direct Debit", "Wire Transfer"];
const statuses = ["Completed", "Pending", "Failed"] as const;

type TransactionFormState = {
  entity: string;
  amount: string;
  type: "Income" | "Expense";
  category: string;
  method: string;
  status: "Completed" | "Pending" | "Failed";
};

const defaultFormState: TransactionFormState = {
  entity: "",
  amount: "",
  type: "Expense",
  category: "Technology",
  method: "Debit Card",
  status: "Completed",
};

function getFormState(transaction?: Transaction | null): TransactionFormState {
  if (!transaction) {
    return defaultFormState;
  }

  return {
    entity: transaction.entity,
    amount: String(Math.abs(transaction.amount)),
    type: transaction.type,
    category: transaction.category,
    method: transaction.method,
    status: transaction.status,
  };
}

export function AddTransactionModal({
  isOpen,
  onClose,
  transaction,
}: {
  isOpen: boolean;
  onClose: () => void;
  transaction?: Transaction | null;
}) {
  const { addTransaction, updateTransaction } = useFinance();
  const isEditMode = Boolean(transaction);
  const [formData, setFormData] = useState<TransactionFormState>(() => getFormState(transaction));

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(formData.amount);
    const nextAmount = formData.type === "Expense" ? -amt : amt;

    if (transaction) {
      updateTransaction(transaction.id, {
        entity: formData.entity,
        amount: nextAmount,
        type: formData.type,
        category: formData.category,
        method: formData.method,
        status: formData.status,
      });
      toast.success("Transaction updated", {
        description: `${formData.entity} - ${formatCurrency(amt)} has been updated.`,
      });
    } else {
      addTransaction({
        entity: formData.entity,
        amount: nextAmount,
        type: formData.type,
        category: formData.category,
        method: formData.method,
        status: formData.status,
      });
      toast.success("Transaction created", {
        description: `${formData.entity} - ${formatCurrency(amt)} has been added to the ledger.`,
      });
    }

    setFormData(defaultFormState);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/30 px-4 py-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <Card
        role="dialog"
        aria-modal="true"
        className="w-full max-w-2xl rounded-3xl border-border bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <CardHeader className="space-y-3 border-b border-border pb-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">
                {isEditMode ? "Edit transaction" : "Add transaction"}
              </CardTitle>
              <CardDescription>
                {isEditMode
                  ? "Update the selected ledger entry and save the revised details."
                  : "Create a new manual ledger entry for finance operations."}
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close modal">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-medium text-foreground">Entity / reference</label>
                <Input
                  required
                  placeholder="Apple Store, Alpha Corp, payroll batch..."
                  value={formData.entity}
                  onChange={(e) => setFormData({ ...formData, entity: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-foreground">Payment status</label>
                <select
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/20"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as "Completed" | "Pending" | "Failed" })}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-medium text-foreground">Amount</label>
                <Input
                  required
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-foreground">Type</label>
                <select
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/20"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as "Income" | "Expense" })}
                >
                  <option value="Expense">Expense</option>
                  <option value="Income">Income</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-medium text-foreground">Category</label>
                <select
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/20"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-foreground">Payment method</label>
                <select
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/20"
                  value={formData.method}
                  onChange={(e) => setFormData({ ...formData, method: e.target.value })}
                >
                  {methods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="gap-2">
                {isEditMode ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {isEditMode ? "Update entry" : "Save entry"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
