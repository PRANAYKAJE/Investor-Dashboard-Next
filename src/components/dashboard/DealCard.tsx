"use client";

import { Bookmark, Star, TrendingUp, Target, Activity, PieChart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleBookmark } from "@/store/investmentSlice";

interface DealCardProps {
  id: string;
  companyName: string;
  industry: string;
  tagline: string;
  matchScore: number;
  targetRaise: string;
  projectedROI: string;
  valuation: string;
  risk: "Low" | "Moderate" | "High";
  stage: string;
  themeColor: string; 
}

export function DealCard({ 
  id, 
  companyName, 
  tagline, 
  matchScore, 
  targetRaise, 
  projectedROI, 
  valuation, 
  risk, 
  stage, 
  themeColor, 
  industry 
}: DealCardProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  
  const savedDealIds = useAppSelector((state) => state.investments.savedDealIds);
  const isSaved = savedDealIds.includes(id);

  const initial = companyName.charAt(0);
  
  const riskColor = 
    risk === 'High' ? 'text-rose-400 border-rose-500/30' : 
    risk === 'Low' ? 'text-emerald-400 border-emerald-500/30' : 
    'text-amber-400 border-amber-500/30';

  return (
    <div 
      onClick={() => router.push(`/deals/${id}`)}
      className="group relative flex flex-col w-full rounded-2xl border hover:border-indigo-500/50 transition-all duration-300 cursor-pointer overflow-hidden isolate"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      {/* Header */}
      <div className="p-5 pb-0 flex justify-between items-start">
        <div className="flex gap-4 items-center min-w-0">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white shadow-lg border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 group-hover:scale-105 transition-transform duration-300 shrink-0">
            {initial}
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold tracking-tight group-hover:text-indigo-400 transition-colors truncate" style={{ color: "var(--foreground)" }}>
              {companyName}
            </h3>
            <div className="flex gap-2 items-center mt-1">
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border truncate" style={{ background: "var(--input-bg)", color: "var(--muted)", borderColor: "var(--border)" }}>
                {stage}
              </span>
              <span className="w-1 h-1 rounded-full shrink-0" style={{ background: "var(--muted)" }} />
              <span className="text-xs font-medium truncate" style={{ color: "var(--muted)" }}>
                {industry}
              </span>
            </div>
          </div>
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            dispatch(toggleBookmark(id));
          }} 
          className="p-2 -mr-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors z-10 shrink-0"
        >
          <Bookmark 
            className={`w-5 h-5 transition-all duration-300 ${isSaved ? 'text-indigo-400 scale-110' : 'hover:text-slate-300'}`} 
            style={!isSaved ? { color: "var(--muted)" } : undefined}
            fill={isSaved ? "currentColor" : "none"} 
            strokeWidth={isSaved ? 1 : 2}
          />
        </button>
      </div>

      {/* Description */}
      <div className="px-5 pt-4 pb-2">
        <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: "var(--muted)" }}>
          {tagline}
        </p>
      </div>

      {/* Match Score Badge */}
      <div className="px-5 py-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <Star className="w-3.5 h-3.5 fill-emerald-400" />
          {matchScore}% Portfolio Match
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="p-5 mt-auto">
        <div className="grid grid-cols-2 gap-y-4 gap-x-6 p-4 rounded-xl border" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
          
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5" style={{ color: "var(--muted)" }}>
              <Target className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Target Raise</span>
            </div>
            <span className="text-sm font-bold" style={{ color: "var(--foreground)" }}>{targetRaise}</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5" style={{ color: "var(--muted)" }}>
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Proj. ROI</span>
            </div>
            <span className="text-sm font-bold text-emerald-400">{projectedROI}</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5" style={{ color: "var(--muted)" }}>
              <PieChart className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Valuation</span>
            </div>
            <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{valuation}</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5" style={{ color: "var(--muted)" }}>
              <Activity className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Risk Level</span>
            </div>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-md border w-max ${riskColor}`}>
              {risk}
            </span>
          </div>

        </div>

        {/* Action Button */}
        <div className="mt-5">
          <button className="w-full py-2.5 rounded-xl hover:bg-indigo-600 text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:ring-2 ring-indigo-500/30"
            style={{ background: "var(--input-bg)", color: "var(--muted)" }}
          >
            Analyze Deal
            <TrendingUp className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 group-hover:text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
