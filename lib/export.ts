import { jsPDF } from "jspdf";
import type { Transaction } from "@/context/FinanceContext";
import { formatCurrency } from "./dashboard";

interface StatsSnapshot {
  balance: number;
  income: number;
  expenses: number;
  savings: number;
  trends: {
    balance: number;
    income: number;
    expenses: number;
    savings: number;
  };
}

interface InsightsReport {
  balance: number;
  savings: number;
  savingsRate: number;
  completionRate: number;
  growthRate: number;
  completedCount: number;
  totalTransactions: number;
  topCategories: Array<{ category: string; amount: number; percentage: number }>;
}

/**
 * Export stats snapshot to PDF
 */
export function exportSnapshotToPDF(stats: StatsSnapshot) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Title
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("Financial Snapshot", pageWidth / 2, 25, { align: "center" });
  
  // Date
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100);
  doc.text(`Generated on ${new Date().toLocaleDateString("en-US", { 
    weekday: "long", 
    year: "numeric", 
    month: "long", 
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  })}`, pageWidth / 2, 33, { align: "center" });
  
  // Reset text color
  doc.setTextColor(0);
  
  // Divider line
  doc.setDrawColor(200);
  doc.line(20, 40, pageWidth - 20, 40);
  
  // Stats cards
  const cards = [
    { 
      label: "Total Balance", 
      value: formatCurrency(stats.balance),
      trend: stats.trends.balance,
      description: "Across treasury and operating accounts"
    },
    { 
      label: "Monthly Income", 
      value: formatCurrency(stats.income),
      trend: stats.trends.income,
      description: "Settled receipts this cycle"
    },
    { 
      label: "Monthly Expenses", 
      value: formatCurrency(stats.expenses),
      trend: stats.trends.expenses,
      description: "Controlled spending versus prior month"
    },
    { 
      label: "Monthly Savings", 
      value: formatCurrency(stats.savings),
      trend: stats.trends.savings,
      description: "Net cash retained this month"
    },
  ];
  
  let yPosition = 55;
  const cardHeight = 35;
  const cardWidth = (pageWidth - 50) / 2;
  
  cards.forEach((card, index) => {
    const xPosition = index % 2 === 0 ? 20 : 25 + cardWidth;
    const currentY = yPosition + Math.floor(index / 2) * (cardHeight + 10);
    
    // Card background
    doc.setFillColor(248, 249, 250);
    doc.roundedRect(xPosition, currentY, cardWidth, cardHeight, 3, 3, "F");
    
    // Label
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100);
    doc.text(card.label.toUpperCase(), xPosition + 8, currentY + 12);
    
    // Value
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text(card.value, xPosition + 8, currentY + 24);
    
    // Trend
    const trendText = `${card.trend >= 0 ? "+" : ""}${card.trend.toFixed(1)}%`;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    if (card.label === "Monthly Expenses") {
      doc.setTextColor(card.trend <= 0 ? 34 : 220, card.trend <= 0 ? 197 : 38, card.trend <= 0 ? 94 : 38);
    } else {
      doc.setTextColor(card.trend >= 0 ? 34 : 220, card.trend >= 0 ? 197 : 38, card.trend >= 0 ? 94 : 38);
    }
    doc.text(trendText, xPosition + cardWidth - 25, currentY + 12);
  });
  
  // Summary section
  yPosition = 160;
  doc.setTextColor(0);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Summary", 20, yPosition);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(60);
  
  const summaryLines = [
    `Current treasury position: ${formatCurrency(stats.balance)}`,
    `Net savings rate: ${stats.income > 0 ? ((stats.savings / stats.income) * 100).toFixed(1) : 0}%`,
    `Income vs Expenses ratio: ${stats.expenses > 0 ? (stats.income / stats.expenses).toFixed(2) : "N/A"}`,
  ];
  
  summaryLines.forEach((line, index) => {
    doc.text(line, 20, yPosition + 12 + (index * 8));
  });
  
  // Footer
  doc.setFontSize(8);
  doc.setTextColor(150);
  doc.text("Finance Dashboard - Confidential", pageWidth / 2, 280, { align: "center" });
  
  // Save the PDF
  doc.save(`financial-snapshot-${new Date().toISOString().split("T")[0]}.pdf`);
}

/**
 * Export transactions to CSV
 */
export function exportTransactionsToCSV(transactions: Transaction[]) {
  // CSV headers
  const headers = [
    "Transaction ID",
    "Date",
    "Entity",
    "Category",
    "Type",
    "Status",
    "Amount",
    "Payment Method"
  ];
  
  // Convert transactions to CSV rows
  const rows = transactions.map(tx => [
    tx.id,
    new Date(tx.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }),
    `"${tx.entity.replace(/"/g, '""')}"`, // Escape quotes in entity name
    tx.category,
    tx.type,
    tx.status,
    tx.amount.toFixed(2),
    tx.method
  ]);
  
  // Combine headers and rows
  const csvContent = [
    headers.join(","),
    ...rows.map(row => row.join(","))
  ].join("\n");
  
  // Create blob and download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  
  link.setAttribute("href", url);
  link.setAttribute("download", `transactions-${new Date().toISOString().split("T")[0]}.csv`);
  link.style.visibility = "hidden";
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
}

/**
 * Export insights report to PDF
 */
export function exportInsightsReportToPDF(report: InsightsReport) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Title
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("Financial Insights Report", pageWidth / 2, 25, { align: "center" });
  
  // Date
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100);
  doc.text(`Generated on ${new Date().toLocaleDateString("en-US", { 
    weekday: "long", 
    year: "numeric", 
    month: "long", 
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  })}`, pageWidth / 2, 33, { align: "center" });
  
  // Reset text color
  doc.setTextColor(0);
  
  // Divider line
  doc.setDrawColor(200);
  doc.line(20, 40, pageWidth - 20, 40);
  
  // Key Metrics Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Key Performance Metrics", 20, 55);
  
  const metrics = [
    { label: "Current Balance", value: formatCurrency(report.balance) },
    { label: "Net Savings", value: formatCurrency(report.savings) },
    { label: "Savings Rate", value: `${report.savingsRate.toFixed(1)}%` },
    { label: "Growth Rate", value: `${report.growthRate >= 0 ? "+" : ""}${report.growthRate.toFixed(1)}%` },
    { label: "Completion Rate", value: `${report.completionRate.toFixed(0)}%` },
    { label: "Settled Transactions", value: `${report.completedCount} of ${report.totalTransactions}` },
  ];
  
  let yPosition = 65;
  const cardHeight = 25;
  const cardWidth = (pageWidth - 50) / 2;
  
  metrics.forEach((metric, index) => {
    const xPosition = index % 2 === 0 ? 20 : 25 + cardWidth;
    const currentY = yPosition + Math.floor(index / 2) * (cardHeight + 5);
    
    // Card background
    doc.setFillColor(248, 249, 250);
    doc.roundedRect(xPosition, currentY, cardWidth, cardHeight, 3, 3, "F");
    
    // Label
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100);
    doc.text(metric.label.toUpperCase(), xPosition + 8, currentY + 10);
    
    // Value
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text(metric.value, xPosition + 8, currentY + 20);
  });
  
  // Spend Concentration Section
  yPosition = 165;
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0);
  doc.text("Spend Concentration", 20, yPosition);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  
  report.topCategories.slice(0, 5).forEach((cat, index) => {
    const currentY = yPosition + 15 + (index * 18);
    
    // Category name and amount
    doc.setTextColor(60);
    doc.text(cat.category, 20, currentY);
    doc.text(formatCurrency(cat.amount), pageWidth - 60, currentY);
    doc.text(`${cat.percentage.toFixed(0)}%`, pageWidth - 25, currentY);
    
    // Progress bar background
    doc.setFillColor(230, 230, 230);
    doc.roundedRect(20, currentY + 3, pageWidth - 45, 4, 2, 2, "F");
    
    // Progress bar fill
    doc.setFillColor(79, 70, 229); // Primary color
    const barWidth = Math.max(((pageWidth - 45) * cat.percentage) / 100, 5);
    doc.roundedRect(20, currentY + 3, barWidth, 4, 2, 2, "F");
  });
  
  // Executive Summary
  yPosition = 265;
  doc.setFontSize(8);
  doc.setTextColor(150);
  doc.text("Finance Dashboard - Executive Insights Report - Confidential", pageWidth / 2, yPosition, { align: "center" });
  
  // Save the PDF
  doc.save(`insights-report-${new Date().toISOString().split("T")[0]}.pdf`);
}
