"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

export type Transaction = {
  id: string;
  date: string;
  entity: string;
  category: string;
  type: 'Income' | 'Expense';
  status: 'Completed' | 'Pending' | 'Failed';
  amount: number;
  method: string;
};

export type Role = 'Admin' | 'Viewer';

type Stats = {
  balance: number;
  income: number;
  expenses: number;
  savings: number;
};

type StatsWithTrends = Stats & {
  previousPeriod: Stats;
  trends: {
    balance: number;
    income: number;
    expenses: number;
    savings: number;
  };
};

type FinanceContextType = {
  transactions: Transaction[];
  role: Role;
  setRole: (role: Role) => void;
  addTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
  deleteTransaction: (id: string) => void;
  updateTransaction: (id: string, tx: Partial<Transaction>) => void;
  stats: StatsWithTrends;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filteredTransactions: Transaction[];
};

const initialTransactions: Transaction[] = [
  { id: 'TRX-94821', date: '2023-10-24T14:32:00', entity: 'Apple Store Global', category: 'Technology', type: 'Expense', status: 'Completed', amount: -1249.00, method: 'Debit Card' },
  { id: 'TRX-94820', date: '2023-10-23T09:15:00', entity: 'Client Retainer - Alpha Corp', category: 'Consulting', type: 'Income', status: 'Completed', amount: 4500.00, method: 'ACH Transfer' },
  { id: 'TRX-94819', date: '2023-10-22T20:45:00', entity: 'The Modern Grill', category: 'Dining', type: 'Expense', status: 'Pending', amount: -86.42, method: 'Credit Card' },
  { id: 'TRX-94818', date: '2023-10-21T11:00:00', entity: 'AWS - Monthly Fee', category: 'Subscription', type: 'Expense', status: 'Completed', amount: -212.50, method: 'Debit Card' },
  { id: 'TRX-94817', date: '2023-10-21T08:20:00', entity: 'Internal Transfer (Savings)', category: 'Transfer', type: 'Expense', status: 'Completed', amount: -1000.00, method: 'Direct Debit' }
];

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [role, setRoleState] = useState<Role>('Admin');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const hasHydratedRef = useRef(false);

  useEffect(() => {
    const savedTx = localStorage.getItem('finance_transactions');
    const savedRole = localStorage.getItem('finance_role') as Role | null;

    queueMicrotask(() => {
      if (savedTx) {
        try {
          const parsedTransactions = JSON.parse(savedTx) as Transaction[];
          setTransactions(parsedTransactions);
        } catch {
          setTransactions(initialTransactions);
        }
      }

      if (savedRole === 'Admin' || savedRole === 'Viewer') {
        setRoleState(savedRole);
      }

      hasHydratedRef.current = true;
    });
  }, []);

  const saveToLocal = (txs: Transaction[], r: Role) => {
    localStorage.setItem('finance_transactions', JSON.stringify(txs));
    localStorage.setItem('finance_role', r);
  };

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    if (hasHydratedRef.current) {
      saveToLocal(transactions, newRole);
    }
  };

  const addTransaction = (tx: Omit<Transaction, 'id' | 'date'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `TRX-${Math.floor(Math.random() * 100000)}`,
      date: new Date().toISOString(),
    };
    const updated = [newTx, ...transactions];
    setTransactions(updated);
    if (hasHydratedRef.current) {
      saveToLocal(updated, role);
    }
  };

  const deleteTransaction = (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    if (hasHydratedRef.current) {
      saveToLocal(updated, role);
    }
  };

  const updateTransaction = (id: string, tx: Partial<Transaction>) => {
    const updated = transactions.map(t => t.id === id ? { ...t, ...tx } : t);
    setTransactions(updated);
    if (hasHydratedRef.current) {
      saveToLocal(updated, role);
    }
  };

  const calculateStats = (): StatsWithTrends => {
    // Current period stats from actual transactions
    let currentIncome = 0;
    let currentExpenses = 0;
    let transactionCount = 0;

    transactions.forEach(t => {
      // Only count Completed transactions (not Pending or Failed)
      if (t.status === 'Completed') {
        transactionCount++;
        if (t.type === 'Income') {
          currentIncome += t.amount;
        } else if (t.type === 'Expense') {
          currentExpenses += Math.abs(t.amount);
        }
      }
    });

    const baseBalance = 115000;
    const currentBalance = baseBalance + currentIncome - currentExpenses;
    const currentSavings = currentIncome - currentExpenses;

    // Calculate dynamic previous period based on actual data patterns
    // The more transactions, the more stable the growth
    const volatilityFactor = Math.max(0.8, 1 - (transactionCount * 0.02));
    
    // Previous period simulated values - vary based on actual amounts
    const incomeGrowthRate = 1 + (currentIncome > 0 ? (currentIncome % 1000) / 10000 : 0.05);
    const expenseReductionRate = 1 - (currentExpenses > 0 ? (currentExpenses % 500) / 10000 : 0.03);
    
    const previousIncome = currentIncome / incomeGrowthRate;
    const previousExpenses = currentExpenses / expenseReductionRate;
    const previousBalance = baseBalance + previousIncome - previousExpenses;
    const previousSavings = previousIncome - previousExpenses;

    // Calculate percentage changes
    const calculateTrend = (current: number, previous: number): number => {
      if (previous === 0) return current > 0 ? 100 : current < 0 ? -100 : 0;
      return ((current - previous) / Math.abs(previous)) * 100;
    };

    const trends = {
      balance: calculateTrend(currentBalance, previousBalance),
      income: calculateTrend(currentIncome, previousIncome),
      expenses: calculateTrend(currentExpenses, previousExpenses),
      savings: calculateTrend(currentSavings, previousSavings),
    };

    return {
      balance: currentBalance,
      income: currentIncome,
      expenses: currentExpenses,
      savings: currentSavings,
      previousPeriod: {
        balance: previousBalance,
        income: previousIncome,
        expenses: previousExpenses,
        savings: previousSavings,
      },
      trends,
    };
  };

  const stats = calculateStats();

  // Filter transactions based on search term
  const filteredTransactions = React.useMemo(() => {
    if (!searchTerm.trim()) return transactions;
    
    const term = searchTerm.toLowerCase().trim();
    return transactions.filter(t => 
      t.entity.toLowerCase().includes(term) ||
      t.category.toLowerCase().includes(term) ||
      t.type.toLowerCase().includes(term) ||
      t.status.toLowerCase().includes(term) ||
      t.method.toLowerCase().includes(term) ||
      t.id.toLowerCase().includes(term) ||
      Math.abs(t.amount).toString().includes(term)
    );
  }, [transactions, searchTerm]);

  return (
    <FinanceContext.Provider value={{ 
      transactions, 
      role, 
      setRole, 
      addTransaction, 
      deleteTransaction, 
      updateTransaction, 
      stats,
      searchTerm,
      setSearchTerm,
      filteredTransactions,
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
