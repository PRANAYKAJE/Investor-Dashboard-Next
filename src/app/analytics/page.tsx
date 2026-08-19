import { Users, Target, Banknote, Percent, ArrowUpRight } from "lucide-react";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { ConversionFunnel } from "@/components/dashboard/ConversionFunnel";
import { FundingChart } from "@/components/dashboard/FundingChart";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header section */}
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Corporate Analytics</h1>
          <p className="text-sm text-slate-400 mt-1">Track your fundraising progress and investor engagement.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg border border-slate-700 transition-all">
          Manage Data Room <ArrowUpRight className="w-4 h-4 ml-2" />
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard 
          title="Total Funding Raised" value="$4.2M" subtitle="Target: $5.0M"
          icon={<Banknote className="w-16 h-16 text-emerald-500" />}
          progress={84}
        />
        <SummaryCard 
          title="Unique Investor Views" value="1,250"
          icon={<Users className="w-16 h-16 text-indigo-500" />}
          trend={{ value: 18.5, label: "this week", isPositive: true }}
        />
        <SummaryCard 
          title="Conversion Rate" value="2.8%" subtitle="Views to Term Sheets"
          icon={<Percent className="w-16 h-16 text-amber-500" />}
          trend={{ value: 0.4, label: "vs sector avg", isPositive: true }}
        />
        <SummaryCard 
          title="Avg Check Size" value="$350k"
          icon={<Target className="w-16 h-16 text-purple-500" />}
        />
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Funding Progress Widget */}
        <div className="bg-slate-800/70 p-6 rounded-xl border border-slate-700/50 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-base font-semibold text-white">Funding Velocity</h3>
              <p className="text-xs text-slate-400 mt-1">Capital commitments over the current round (Series A)</p>
            </div>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-semibold tracking-wider">
              84% FUNDED
            </span>
          </div>
          <FundingChart />
        </div>

        {/* Conversion Funnel Widget */}
        <div className="bg-slate-800/70 p-6 rounded-xl border border-slate-700/50 shadow-sm">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-white">Investor Funnel</h3>
            <p className="text-xs text-slate-400 mt-1">Drop-off rates from discovery to term sheet</p>
          </div>
          <ConversionFunnel />
        </div>

      </div>
      
      {/* Recent Investor Activity Feed */}
      <div className="bg-slate-800/70 rounded-xl border border-slate-700/50 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-700/50 bg-slate-800/30">
          <h3 className="text-base font-semibold text-white">Recent Investor Activity</h3>
        </div>
        <div className="divide-y divide-slate-700/50">
          
          {/* Activity Item 1 */}
          <div className="p-5 flex items-center justify-between hover:bg-slate-800/40 transition-colors">
            <div className="flex items-center gap-4">
              <img src="https://ui-avatars.com/api/?name=Sequoia+Capital&background=0f172a&color=6366f1" alt="VC" className="w-10 h-10 rounded shadow-sm border border-slate-700" />
              <div>
                <p className="text-sm font-medium text-white">Sequoia Capital requested Data Room access.</p>
                <p className="text-xs text-slate-400">2 hours ago</p>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded text-xs font-medium transition-colors">Review</button>
          </div>

          {/* Activity Item 2 */}
          <div className="p-5 flex items-center justify-between hover:bg-slate-800/40 transition-colors">
            <div className="flex items-center gap-4">
              <img src="https://ui-avatars.com/api/?name=Angel+Syndicate&background=0f172a&color=10b981" alt="Angel" className="w-10 h-10 rounded shadow-sm border border-slate-700" />
              <div>
                <p className="text-sm font-medium text-white">Angel Syndicate submitted a soft commitment of $500k.</p>
                <p className="text-xs text-slate-400">Yesterday at 4:30 PM</p>
              </div>
            </div>
            <span className="text-xs text-emerald-500 font-medium px-2 py-1 bg-emerald-500/10 rounded">Committed</span>
          </div>

        </div>
      </div>

    </div>
  );
}