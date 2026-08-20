"use client";

import { Download, Wallet, Briefcase, LineChart, ShieldAlert } from "lucide-react";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { GrowthChart } from "@/components/dashboard/GrowthChart";
import { IndustryChart } from "@/components/dashboard/IndustryChart";
import { RecommendedDeals } from "@/components/dashboard/RecommendedDeals";

export default function DashboardPage() {
  const handleExport = () => {
    const reportData = [
      ["Metric", "Value", "Notes"],
      ["Total Investments", "$2.4M", "Up 12.5% vs last month"],
      ["Active Deals", "14", "3 pending closing"],
      ["Avg ROI Projections", "18.2%", "2.1% Above target"],
      ["Risk Profile", "Moderate", "Optimal range"]
    ];

    const csvContent = reportData.map(row => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "3D_Bharat_Portfolio_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>Overview</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>Track your portfolio performance and market trends.</p>
        </div>
        <button 
          onClick={handleExport}
          className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-lg shadow-indigo-500/20 transition-all active:scale-95 shrink-0"
        >
          <Download className="w-4 h-4 mr-2" /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard 
          title="Total Investments" value="$2.4M"
          icon={<Wallet className="w-16 h-16 text-indigo-100" />}
          trend={{ value: 12.5, label: "vs last month", isPositive: true }}
        />
        <SummaryCard 
          title="Active Deals" value="14" subtitle="3 pending closing"
          icon={<Briefcase className="w-16 h-16 text-emerald-500" />}
        />
        <SummaryCard 
          title="Avg ROI Projections" value="18.2%"
          icon={<LineChart className="w-16 h-16 text-blue-500" />}
          trend={{ value: 2.1, label: "Above target", isPositive: true }}
        />
        <SummaryCard 
          title="Risk Profile" value="Moderate" progress={60}
          icon={<ShieldAlert className="w-15 h-15 text-amber-500" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-xl border shadow-sm" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
            <div>
              <h3 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>Investment Growth</h3>
              <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>Portfolio value over the last 12 months</p>
            </div>
            <select className="border text-xs rounded-md px-3 py-1.5 outline-none cursor-pointer" style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}>
              <option>Last 12 Months</option>
              <option>Year to Date</option>
            </select>
          </div>
          <GrowthChart />
        </div>

        <div className="p-6 rounded-xl border shadow-sm flex flex-col" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <div className="mb-2">
             <h3 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>Industry Distribution</h3>
             <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>Current portfolio allocation</p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <IndustryChart />
          </div>
        </div>
      </div>

      <RecommendedDeals />
    </div>
  );
}
