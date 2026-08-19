import { Download, Wallet, Briefcase, LineChart, ShieldAlert } from "lucide-react";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { GrowthChart } from "@/components/dashboard/GrowthChart";
import { IndustryChart } from "@/components/dashboard/IndustryChart";
import { RecommendedDeals } from "@/components/dashboard/RecommendedDeals";

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header section */}
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Overview</h1>
          <p className="text-sm text-slate-400 mt-1">Track your portfolio performance and market trends.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg shadow-lg shadow-indigo-500/20 transition-all">
          <Download className="w-4 h-4 mr-2" /> Export Report
        </button>
      </div>

      {/* KPI Cards section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
          icon={<ShieldAlert className="w-16 h-16 text-amber-500" />}
        />
      </div>

      {/* Main Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Growth Chart Container */}
        <div className="lg:col-span-2 bg-slate-800/70 p-6 rounded-xl border border-slate-700/50 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-base font-semibold text-white">Investment Growth</h3>
              <p className="text-xs text-slate-400 mt-1">Portfolio value over the last 12 months</p>
            </div>
            <select className="bg-slate-900 border border-slate-700 text-xs rounded-md px-3 py-1.5 text-slate-300 outline-none cursor-pointer">
              <option>Last 12 Months</option>
              <option>Year to Date</option>
            </select>
          </div>
          <GrowthChart />
        </div>

        {/* Industry Chart Container */}
        <div className="bg-slate-800/70 p-6 rounded-xl border border-slate-700/50 shadow-sm flex flex-col">
          <div className="mb-2">
             <h3 className="text-base font-semibold text-white">Industry Distribution</h3>
             <p className="text-xs text-slate-400 mt-1">Current portfolio allocation</p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <IndustryChart />
          </div>
        </div>
      </div>

      {/* Recommendation Engine Widget */}
      <RecommendedDeals />
      
    </div>
  );
}