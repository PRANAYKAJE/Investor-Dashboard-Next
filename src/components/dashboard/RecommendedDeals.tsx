"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, Loader2, ArrowRight } from "lucide-react";
import { useRecommendationEngine, UserPreferences } from "@/hooks/useRecommendationEngine";
import { dealService } from "@/services/dealService";
import { Deal } from "@/types/deal";

// Simulated logged-in user profile
const currentUserProfile: UserPreferences = {
  preferredIndustries: ['SaaS', 'Fintech', 'Cleantech'],
  riskTolerance: 'Moderate',
  maxBudget: 5.0, // $5M
  targetROI: 15.0 // 15%
};

export function RecommendedDeals() {
  const router = useRouter();
  const [allDeals, setAllDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch all available deals to feed the engine
  useEffect(() => {
    dealService.getDeals({ limit: 50 }).then(res => {
      setAllDeals(res.data);
      setLoading(false);
    });
  }, []);

  // ⚡️ Pass data through our Memoized Recommendation Engine hook
  const recommendations = useRecommendationEngine(allDeals, currentUserProfile);
  
  // Grab only the top 4 matches for the dashboard widget
  const topPicks = recommendations.slice(0, 4);

  return (
    <div className="bg-slate-800/70 backdrop-blur-md rounded-xl border border-slate-700/50 overflow-hidden shadow-sm">
      <div className="p-5 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/30">
        <div>
          <h3 className="text-base font-semibold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500" /> AI Recommended Deals
          </h3>
          <p className="text-xs text-slate-400 mt-1">Dynamically scored against your profile</p>
        </div>
        <button 
          onClick={() => router.push('/recommendations')} 
          className="text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center"
        >
          View All <ArrowRight className="w-3 h-3 ml-1" />
        </button>
      </div>
      
      <div className="overflow-x-auto">
        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
          </div>
        ) : (
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-700/50 text-xs uppercase tracking-wider text-slate-400 bg-slate-900/50">
                <th className="px-5 py-3 font-medium">Company</th>
                <th className="px-5 py-3 font-medium">Industry</th>
                <th className="px-5 py-3 font-medium">Target ROI</th>
                <th className="px-5 py-3 font-medium">Match Score</th>
                <th className="px-5 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50 text-sm">
              {topPicks.map((deal) => (
                <tr key={deal.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded bg-${deal.themeColor}-500/20 text-${deal.themeColor}-400 flex items-center justify-center font-bold`}>
                        {deal.companyName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-white">{deal.companyName}</p>
                        <p className="text-xs text-slate-400">{deal.stage}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className="px-2.5 py-1 bg-slate-700/50 text-slate-300 rounded-full text-xs border border-slate-600">
                      {deal.industry}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-emerald-500 font-medium">{deal.projectedROI}%</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium w-8">{deal.matchScore}%</span>
                      <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${deal.matchScore >= 90 ? 'bg-emerald-500' : deal.matchScore >= 70 ? 'bg-indigo-500' : 'bg-amber-500'}`} 
                          style={{ width: `${deal.matchScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button 
                      onClick={() => router.push(`/deals/${deal.id}`)}
                      className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-medium transition-colors"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}