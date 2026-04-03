/* eslint-disable */

"use client";

import { useFinance } from "@/context/FinanceContext";
import { 
  TrendingUp, 
  ArrowUpRight, 
  PieChart, 
  Target, 
  Globe,
  Zap,
  BarChart3
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Insights() {
  const { transactions, stats } = useFinance();

  // Simple category breakdown logic
  const categoryMap: Record<string, number> = {};
  transactions.forEach(t => {
    if (t.type === 'Expense') {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + Math.abs(t.amount);
    }
  });

  const sortedCategories = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]);
  const highest = sortedCategories[0] || ["N/A", 0];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency", currency: "USD", maximumFractionDigits: 0
    }).format(Math.abs(amount));
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Category Breakdown */}
      <div className="lg:col-span-1 bg-card p-10 rounded-[2.5rem] border border-border shadow-sm flex flex-col justify-between h-full">
        <div>
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
            <PieChart className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-2xl font-black text-foreground mb-1">Top Expenditures</h3>
          <p className="text-sm text-muted-foreground mb-10">Analyze your highest spending categories across all regions.</p>
          
          <div className="space-y-6">
            {sortedCategories.slice(0, 4).map(([cat, amt], i) => (
              <div key={cat} className="group">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-black uppercase tracking-widest text-foreground group-hover:text-primary transition-colors">{cat}</p>
                  <p className="text-sm font-black text-foreground">{formatCurrency(amt)}</p>
                </div>
                <div className="w-full h-2.5 bg-secondary rounded-full overflow-hidden border border-secondary">
                  <div className={cn(
                    "h-full rounded-full transition-all duration-500",
                    i === 0 ? "bg-primary" : "bg-primary/40"
                  )} style={{ width: `${(amt / highest[1]) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 p-6 bg-secondary/30 rounded-[2rem] border border-border/50">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 shadow-sm"><Zap className="w-5 h-5" /></div>
            <div>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Observation</p>
              <p className="text-sm font-black text-foreground">Highest Category: {highest[0]}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your {highest[0]} expenses represent approx {Math.round((highest[1] / stats.expenses) * 100)}% of total monthly spend. Reducing this by 10% would save {formatCurrency(highest[1] * 0.1)} next month.
          </p>
        </div>
      </div>

      {/* Monthly Metrics / Trend */}
      <div className="lg:col-span-2 bg-card p-10 rounded-[2.5rem] border border-border shadow-sm flex flex-col justify-between h-full group">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-2xl font-black text-foreground mb-1">Balance Trend</h3>
            <p className="text-sm text-muted-foreground">Historical movement of your total net worth over the last 7 months.</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl border border-secondary shadow-inner">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-[10px] font-black text-foreground uppercase tracking-widest">+12% Growth</span>
          </div>
        </div>

        <div className="flex-1 min-h-[300px] flex items-end justify-between gap-4 px-4 pb-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          {[
            { m: "Jan", v: 40 }, { m: "Feb", v: 65 }, { m: "Mar", v: 50 },
            { m: "Apr", v: 85 }, { m: "May", v: 70 }, { m: "Jun", v: 95 },
            { m: "Jul", v: 100 }
          ].map((item, i) => (
            <div key={item.m} className="flex-1 flex flex-col items-center group/bar relative">
              <div 
                className={cn(
                  "w-full rounded-2xl transition-all duration-700 cursor-pointer shadow-sm border border-primary/10",
                  i === 6 ? "bg-primary shadow-lg shadow-primary/20" : "bg-primary/20 hover:bg-primary/40"
                )} 
                style={{ height: `${item.v}%` }} 
              />
              <p className="text-[10px] font-black uppercase text-muted-foreground mt-4 tracking-widest">{item.m}</p>
              
              {/* Tooltip on hover */}
              <div className="absolute opacity-0 group-hover/bar:opacity-100 bottom-full mb-4 bg-foreground text-background px-4 py-2 rounded-xl text-[10px] font-black transition-all duration-300 pointer-events-none whitespace-nowrap shadow-2xl z-20">
                ${(item.v * 1500).toLocaleString()} • {item.m} 
              </div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-12 pt-12 border-t border-border">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-500 shadow-sm border border-green-100"><ArrowUpRight className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1">Growth Forecast</p>
              <p className="text-sm font-black text-foreground">Next month: +$5,200 (est.)</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm border border-blue-100"><Globe className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1">Global Reach</p>
              <p className="text-sm font-black text-foreground">Managed across 25+ regions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
