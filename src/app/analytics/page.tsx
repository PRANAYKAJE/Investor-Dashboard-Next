import { Users, Target, Banknote, Percent, ArrowUpRight } from "lucide-react";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { ConversionFunnel } from "@/components/dashboard/ConversionFunnel";
import { FundingChart } from "@/components/dashboard/FundingChart";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>Corporate Analytics</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>Track your fundraising progress and investor engagement.</p>
        </div>
        <button className="flex items-center px-4 py-2 border text-sm font-medium rounded-lg transition-all shrink-0 hover:opacity-80"
          style={{ background: "var(--input-bg)", color: "var(--foreground)", borderColor: "var(--border)" }}
        >
          Manage Data Room <ArrowUpRight className="w-4 h-4 ml-2" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border shadow-sm" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
            <div>
              <h3 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>Funding Velocity</h3>
              <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>Capital commitments over the current round (Series A)</p>
            </div>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-semibold tracking-wider shrink-0">
              84% FUNDED
            </span>
          </div>
          <FundingChart />
        </div>

        <div className="p-6 rounded-xl border shadow-sm" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <div className="mb-6">
            <h3 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>Investor Funnel</h3>
            <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>Drop-off rates from discovery to term sheet</p>
          </div>
          <ConversionFunnel />
        </div>
      </div>
      
      <div className="rounded-xl border overflow-hidden shadow-sm" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
        <div className="p-5 border-b" style={{ borderColor: "var(--border)" }}>
          <h3 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>Recent Investor Activity</h3>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:opacity-90 transition-opacity">
            <div className="flex items-center gap-4">
              <img src="https://ui-avatars.com/api/?name=Sequoia+Capital&background=0f172a&color=6366f1" alt="VC" className="w-10 h-10 rounded shadow-sm border" style={{ borderColor: "var(--border)" }} />
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>Sequoia Capital requested Data Room access.</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>2 hours ago</p>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded text-xs font-medium transition-colors shrink-0">Review</button>
          </div>

          <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:opacity-90 transition-opacity">
            <div className="flex items-center gap-4">
              <img src="https://ui-avatars.com/api/?name=Angel+Syndicate&background=0f172a&color=10b981" alt="Angel" className="w-10 h-10 rounded shadow-sm border" style={{ borderColor: "var(--border)" }} />
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>Angel Syndicate submitted a soft commitment of $500k.</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>Yesterday at 4:30 PM</p>
              </div>
            </div>
            <span className="text-xs text-emerald-500 font-medium px-2 py-1 bg-emerald-500/10 rounded shrink-0">Committed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
