/* eslint-disable */

"use client";

import { useFinance, Transaction } from "@/context/FinanceContext";
import { format } from "date-fns";
import { 
  ArrowRight, 
  CreditCard, 
  DollarSign, 
  MoreHorizontal, 
  Trash2, 
  Edit3,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { AddTransactionModal } from "./AddTransactionModal";

export function RecentTransactions({ limit = 5 }: { limit?: number }) {
  const { transactions, role, deleteTransaction } = useFinance();
  const [filter, setFilter] = useState<'All' | 'Income' | 'Expense' | 'Pending'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTxs = transactions
    .filter(t => {
      if (filter === 'All') return true;
      if (filter === 'Income') return t.type === 'Income';
      if (filter === 'Expense') return t.type === 'Expense';
      if (filter === 'Pending') return t.status === 'Pending';
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency", currency: "USD",
    }).format(Math.abs(amount));
  };

  const getIcon = (category: string, type: string) => {
    if (type === 'Income') return <DollarSign className="w-5 h-5 text-green-500" />;
    if (category === 'Technology') return <CreditCard className="w-5 h-5 text-blue-500" />;
    if (category === 'Subscription') return <Clock className="w-5 h-5 text-violet-500" />;
    return <ArrowRight className="w-5 h-5 text-slate-500" />;
  };

  return (
    <div className="bg-card rounded-[2.5rem] border border-border shadow-sm p-8 overflow-hidden h-full flex flex-col">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 pb-6 border-b border-border">
        <div>
          <h3 className="text-2xl font-black text-foreground mb-1">Recent Transactions</h3>
          <p className="text-sm text-muted-foreground">Monitor and manage your latest financial activity.</p>
        </div>
        
        <div className="flex bg-secondary p-1 rounded-2xl border border-secondary shadow-inner">
          {['All', 'Income', 'Expense', 'Pending'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={cn(
                "px-5 py-2 text-xs font-bold rounded-xl transition-all",
                filter === f ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 -mx-8 overflow-auto px-8 scrollbar-hide">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border/10 text-[11px] font-black uppercase text-muted-foreground tracking-widest bg-secondary/30 rounded-full h-10 px-4">
              <th className="px-6 pb-4">Entity & Category</th>
              <th className="px-6 pb-4 hidden lg:table-cell">Status</th>
              <th className="px-6 pb-4 hidden xl:table-cell">Method</th>
              <th className="px-6 pb-4 text-right">Amount</th>
              {role === 'Admin' && <th className="px-6 pb-4 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/5">
            {filteredTxs.map((t) => {
              const isIncome = t.type === 'Income';
              const isPending = t.status === 'Pending';
              
              return (
                <tr key={t.id} className="group hover:bg-secondary/20 transition-all duration-300 rounded-[2rem]">
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center border border-border/50 shadow-sm group-hover:scale-105 transition-transform duration-300">
                        {getIcon(t.category, t.type)}
                      </div>
                      <div>
                        <p className="text-sm font-black text-foreground">{t.entity}</p>
                        <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">{t.category} • {format(new Date(t.date), 'MMM dd, yyyy')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6 hidden lg:table-cell">
                    <div className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black",
                      isPending ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-green-50 text-green-600 border border-green-100"
                    )}>
                      {isPending ? <Clock className="w-3 h-3 animate-spin-slow" /> : <CheckCircle2 className="w-3 h-3" />}
                      {t.status}
                    </div>
                  </td>
                  <td className="px-6 py-6 hidden xl:table-cell">
                    <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{t.method}</p>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <p className={cn("text-sm font-black tracking-tight", isIncome ? "text-green-600" : "text-foreground")}>
                      {isIncome ? '+' : '-'}{formatCurrency(t.amount)}
                    </p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">{t.type}</p>
                  </td>
                  {role === 'Admin' && (
                    <td className="px-6 py-6">
                      <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-blue-50 text-blue-500 rounded-xl transition-colors border border-transparent hover:border-blue-100 shadow-sm"><Edit3 className="w-4 h-4" /></button>
                        <button 
                          onClick={() => deleteTransaction(t.id)}
                          className="p-2 hover:bg-red-50 text-red-500 rounded-xl transition-colors border border-transparent hover:border-red-100 shadow-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
            {filteredTxs.length === 0 && (
              <tr>
                <td colSpan={6} className="py-20 text-center">
                  <div className="flex flex-col items-center gap-4 text-muted-foreground">
                    <Search className="w-12 h-12 opacity-20" />
                    <p className="font-black uppercase tracking-widest text-xs">No transactions found</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {role === 'Admin' && (
        <div className="mt-8 pt-8 border-t border-border">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center justify-center gap-3 active:scale-95"
          >
            <Plus className="w-4 h-4" /> Add Transaction
          </button>
        </div>
      )}

      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
