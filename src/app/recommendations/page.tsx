"use client";

import { useEffect, useState } from "react";
import {
  Zap,
  Loader2,
  Target,
  Briefcase,
  ShieldAlert,
  BadgePercent,
} from "lucide-react";
import {
  useRecommendationEngine,
  UserPreferences,
} from "@/hooks/useRecommendationEngine";
import { dealService } from "@/services/dealService";
import { Deal, RiskLevel } from "@/types/deal";
import { DealCard } from "@/components/dashboard/DealCard";

export default function RecommendationsPage() {
  const [allDeals, setAllDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. STATE: This replaces the static profile.
  // It holds the current values of all the dropdowns.
  const [preferences, setPreferences] = useState<UserPreferences>({
    preferredIndustries: ["SaaS", "Fintech", "Cleantech", "Health"],
    riskTolerance: "Moderate",
    maxBudget: 10.0,
    targetROI: 15.0,
  });

  // Fetch data on mount
  useEffect(() => {
    dealService.getDeals({ limit: 50 }).then((res) => {
      setAllDeals(res.data);
      setLoading(false);
    });
  }, []);

  // 2. THE ENGINE: We pass the dynamic React state here.
  // Whenever a user changes a dropdown, this hook instantly recalculates!
  const recommendations = useRecommendationEngine(allDeals, preferences);
  const topPicks = recommendations.slice(0, 9);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          AI
          Recommendations
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Adjust your criteria below. The engine will instantly recalculate
          match scores and recommend the best deals.
        </p>
      </div>

      {/* 3. THE DROPDOWNS: Interactive User Preferences Configuration */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 mb-8 shadow-sm">
        <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
          Configure Matching Criteria
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Industry Dropdown */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="w-full">
              <label className="text-xs text-slate-400 block mb-1">
                Industries
              </label>
              <select
                value={preferences.preferredIndustries.join(",")}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    preferredIndustries: e.target.value.split(","),
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 text-sm rounded-lg px-3 py-2 text-white outline-none focus:border-indigo-500 transition-colors cursor-pointer"
              >
                <option value="SaaS,Fintech,Cleantech,Health">
                  All Industries
                </option>
                <option value="SaaS">SaaS Only</option>
                <option value="Fintech">Fintech Only</option>
                <option value="Cleantech">Cleantech Only</option>
                <option value="Health">Healthcare Only</option>
                <option value="SaaS,Fintech">Tech (SaaS & Fintech)</option>
              </select>
            </div>
          </div>

          {/* Risk Tolerance Dropdown */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="w-full">
              <label className="text-xs text-slate-400 block mb-1">
                Target Risk
              </label>
              <select
                value={preferences.riskTolerance}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    riskTolerance: e.target.value as RiskLevel,
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 text-sm rounded-lg px-3 py-2 text-white outline-none focus:border-amber-500 transition-colors cursor-pointer"
              >
                <option value="Low">Low Risk</option>
                <option value="Moderate">Moderate Risk</option>
                <option value="High">High Risk</option>
              </select>
            </div>
          </div>

          {/* Max Budget Selection */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div className="w-full">
              <label className="text-xs text-slate-400 block mb-1">
                Max Target Raise
              </label>
              <select
                value={preferences.maxBudget} // React will perfectly match this number now
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    maxBudget: Number(e.target.value),
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 text-sm rounded-lg px-3 py-2 text-white outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              >
                {/* FIX: Removed the .0 from the values so they match JavaScript numbers */}
                <option value={2}>Up to $2.0M</option>
                <option value={5}>Up to $5.0M</option>
                <option value={10}>Up to $10.0M</option>
                <option value={50}>Up to $50.0M</option>
              </select>
            </div>
          </div>

          {/* Target ROI Dropdown */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
              <BadgePercent className="w-5 h-5" />
            </div>
            <div className="w-full">
              <label className="text-xs text-slate-400 block mb-1">
                Minimum Target ROI
              </label>
              <select
                value={preferences.targetROI}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    targetROI: Number(e.target.value),
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 text-sm rounded-lg px-3 py-2 text-white outline-none focus:border-purple-500 transition-colors cursor-pointer"
              >
                <option value="10">10%+ ROI</option>
                <option value="15">15%+ ROI</option>
                <option value="20">20%+ ROI</option>
                <option value="25">25%+ ROI</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 4. RENDER RESULTS */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : topPicks.length === 0 ? (
        <div className="text-center py-12 text-slate-400 bg-slate-800/30 rounded-xl border border-slate-700/50">
          No deals match your highly specific criteria. Try broadening your
          preferences.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topPicks.map((deal) => (
            <DealCard
              key={deal.id}
              id={deal.id}
              companyName={deal.companyName}
              industry={deal.industry}
              stage={deal.stage}
              tagline={deal.tagline}
              matchScore={deal.matchScore}
              targetRaise={`$${deal.targetRaise}M`}
              projectedROI={`${deal.projectedROI}%`}
              valuation={`$${deal.valuation}M`}
              risk={deal.riskLevel}
              themeColor={deal.themeColor}
            />
          ))}
        </div>
      )}
    </div>
  );
}
