"use client";

import { useEffect, useState } from "react";
import { Zap, Loader2, Target, Briefcase, ShieldAlert, BadgePercent } from "lucide-react";
import { useRecommendationEngine, UserPreferences } from "@/hooks/useRecommendationEngine";
import { dealService } from "@/services/dealService";
import { Deal } from "@/types/deal";
import { DealCard } from "@/components/dashboard/DealCard";

// Simulated logged-in user profile used for the memoized engine calculations
const currentUserProfile: UserPreferences = {
  preferredIndustries: ['SaaS', 'Fintech', 'Cleantech'],
  riskTolerance: 'Moderate',
  maxBudget: 5.0, // $5M
  targetROI: 15.0 // 15%
};

export default function RecommendationsPage() {
  const [allDeals, setAllDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch the raw data pool
  useEffect(() => {
    dealService.getDeals({ limit: 50 }).then(res => {
      setAllDeals(res.data);
      setLoading(false);
    });
  }, []);

  // 2. Pass data through our Memoized Recommendation Engine hook
  const recommendations = useRecommendationEngine(allDeals, currentUserProfile);
  
  // Get the top 9 matches for the grid
  const topPicks = recommendations.slice(0, 9);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Zap className="w-6 h-6 text-amber-500 fill-amber-500" /> AI Recommendations
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Deals dynamically scored and sorted based on your risk profile, industry interests, and budget compatibility.
        </p>
      </div>

      {/* User Preferences Display */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 mb-8">
        <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Your Matching Criteria</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Industries</p>
              <p className="text-sm font-medium text-white line-clamp-1">{currentUserProfile.preferredIndustries.join(', ')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-amber-500/10 flex items-center justify-center text-amber-500">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Target Risk</p>
              <p className="text-sm font-medium text-white">{currentUserProfile.riskTolerance}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Max Budget</p>
              <p className="text-sm font-medium text-white">${currentUserProfile.maxBudget}M</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-purple-500/10 flex items-center justify-center text-purple-400">
              <BadgePercent className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Target ROI</p>
              <p className="text-sm font-medium text-white">{currentUserProfile.targetROI}%+</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Deals Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topPicks.map(deal => (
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