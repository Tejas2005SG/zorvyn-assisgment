# 💰 Finance Dashboard

A modern, interactive finance dashboard built with Next.js 16, React, and Tailwind CSS. This application provides real-time visibility into financial health with intuitive visualizations, transaction management, and role-based access control.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss)

---

<img width="1919" height="1090" alt="image" src="https://github.com/user-attachments/assets/935c81cf-8c20-4ea6-8eed-a6b18bf9a513" />


---

<img width="1919" height="1091" alt="image" src="https://github.com/user-attachments/assets/9c72e67d-4622-4a51-8a50-a551926b5345" />

---

<img width="1918" height="1088" alt="image" src="https://github.com/user-attachments/assets/3a51dff5-2b77-4da8-82c6-3d8c6dbe3f80" />

---

<img width="1919" height="1092" alt="image" src="https://github.com/user-attachments/assets/470ae8f7-4f40-4396-9492-3ea4848f2980" />

---
## 🚀 Features

### 📊 Dashboard Overview
- **Summary Cards**: Real-time display of Total Balance, Monthly Income, Monthly Expenses, and Net Savings with dynamic trend percentages  
- **Balance Trend Chart**: Interactive area chart showing 7-month cash position trajectory  
- **Expense Breakdown**: Donut chart visualizing spending distribution by category  
- **Dynamic Calculations**: All statistics calculated from real transaction data  

---

### 💳 Transactions Management
- Full transaction ledger with date, amount, category, type, and status  
- Global search across entities, categories, methods, and amounts  
- Filters: All, Income, Expense, Pending  
- Sorted by newest transactions first  
- CRUD operations (Admin only)  
- Payment status tracking: Completed, Pending, Failed  

---

### 🔐 Role-Based Access
- **Admin Mode** → Full access (CRUD)  
- **Viewer Mode** → Read-only  
- Easy role toggle from header  

---

### 📈 Insights & Analytics
- Balance trajectory visualization  
- Spend concentration breakdown  
- Leadership insights & key metrics  
- Growth and financial momentum tracking  

---

### 📤 Export Features
- Export reports as **PDF**  
- Download transactions as **CSV**  

---

### ⚙️ Additional Features
- Dark / Light / System theme toggle  
- localStorage persistence  
- Fully responsive design  
- Graceful empty states  

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)  
- **Language**: TypeScript  
- **Styling**: Tailwind CSS 4  
- **UI**: shadcn/ui  
- **Charts**: Recharts  
- **PDF**: jsPDF  
- **Icons**: Lucide React  
- **Date Utils**: date-fns  

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm / bun  

---

### Installation

```bash
git clone https://github.com/your-username/finance-dashboard.git
cd finance-dashboard
npm install
