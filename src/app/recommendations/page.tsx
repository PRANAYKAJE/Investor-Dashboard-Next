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

  const [preferences, setPreferences] = useState<UserPreferences>({
    preferredIndustries: ["SaaS", "Fintech", "Cleantech", "Health"],
    riskTolerance: "Moderate",
    maxBudget: 10.0,
    targetROI: 15.0,
  });

  useEffect(() => {
    dealService.getDeals({ limit: 50 }).then((res) => {
      setAllDeals(res.data);
      setLoading(false);
    });
  }, []);

  const recommendations = useRecommendationEngine(allDeals, preferences);
  const topPicks = recommendations.slice(0, 9);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2" style={{ color: "var(--foreground)" }}>
          <Zap className="w-6 h-6 text-amber-500" />
          AI Recommendations
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          Adjust your criteria below. The engine will instantly recalculate match scores and recommend the best deals.
        </p>
      </div>

      <div className="border rounded-xl p-5 mb-8 shadow-sm"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: "var(--foreground)" }}>
          Configure Matching Criteria
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="w-full">
              <label className="text-xs block mb-1" style={{ color: "var(--muted)" }}>Industries</label>
              <select
                value={preferences.preferredIndustries.join(",")}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    preferredIndustries: e.target.value.split(","),
                  })
                }
                className="w-full border text-sm rounded-lg px-3 py-2 outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
              >
                <option value="SaaS,Fintech,Cleantech,Health">All Industries</option>
                <option value="SaaS">SaaS Only</option>
                <option value="Fintech">Fintech Only</option>
                <option value="Cleantech">Cleantech Only</option>
                <option value="Health">Healthcare Only</option>
                <option value="SaaS,Fintech">Tech (SaaS & Fintech)</option>
              </select>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="w-full">
              <label className="text-xs block mb-1" style={{ color: "var(--muted)" }}>Target Risk</label>
              <select
                value={preferences.riskTolerance}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    riskTolerance: e.target.value as RiskLevel,
                  })
                }
                className="w-full border text-sm rounded-lg px-3 py-2 outline-none focus:border-amber-500 transition-colors cursor-pointer"
                style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
              >
                <option value="Low">Low Risk</option>
                <option value="Moderate">Moderate Risk</option>
                <option value="High">High Risk</option>
              </select>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div className="w-full">
              <label className="text-xs block mb-1" style={{ color: "var(--muted)" }}>Max Target Raise</label>
              <select
                value={preferences.maxBudget}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    maxBudget: Number(e.target.value),
                  })
                }
                className="w-full border text-sm rounded-lg px-3 py-2 outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
              >
                <option value={2}>Up to $2.0M</option>
                <option value={5}>Up to $5.0M</option>
                <option value={10}>Up to $10.0M</option>
                <option value={50}>Up to $50.0M</option>
              </select>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
              <BadgePercent className="w-5 h-5" />
            </div>
            <div className="w-full">
              <label className="text-xs block mb-1" style={{ color: "var(--muted)" }}>Minimum Target ROI</label>
              <select
                value={preferences.targetROI}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    targetROI: Number(e.target.value),
                  })
                }
                className="w-full border text-sm rounded-lg px-3 py-2 outline-none focus:border-purple-500 transition-colors cursor-pointer"
                style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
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

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : topPicks.length === 0 ? (
        <div className="text-center py-12 border rounded-xl"
          style={{ background: "var(--card)", borderColor: "var(--border)", color: "var(--muted)" }}
        >
          No deals match your highly specific criteria. Try broadening your preferences.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
