"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, Loader2, ArrowRight } from "lucide-react";
import { useRecommendationEngine, UserPreferences } from "@/hooks/useRecommendationEngine";
import { dealService } from "@/services/dealService";
import { Deal } from "@/types/deal";

const currentUserProfile: UserPreferences = {
  preferredIndustries: ['SaaS', 'Fintech', 'Cleantech'],
  riskTolerance: 'Moderate',
  maxBudget: 5.0,
  targetROI: 15.0
};

export function RecommendedDeals() {
  const router = useRouter();
  const [allDeals, setAllDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dealService.getDeals({ limit: 50 }).then(res => {
      setAllDeals(res.data);
      setLoading(false);
    });
  }, []);

  const recommendations = useRecommendationEngine(allDeals, currentUserProfile);
  const topPicks = recommendations.slice(0, 4);

  return (
    <div className="backdrop-blur-md rounded-xl border overflow-hidden shadow-sm"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <div className="p-4 sm:p-5 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <h3 className="text-base font-semibold flex items-center gap-2" style={{ color: "var(--foreground)" }}>
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500" /> AI Recommended Deals
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>Dynamically scored against your profile</p>
        </div>
        <button 
          onClick={() => router.push('/recommendations')} 
          className="text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center shrink-0"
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
          <table className="w-full text-left border-collapse min-w-[550px]">
            <thead>
              <tr className="border-b text-xs uppercase tracking-wider" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
                <th className="px-4 sm:px-5 py-3 font-medium">Company</th>
                <th className="px-4 sm:px-5 py-3 font-medium hidden sm:table-cell">Industry</th>
                <th className="px-4 sm:px-5 py-3 font-medium">Target ROI</th>
                <th className="px-4 sm:px-5 py-3 font-medium">Match Score</th>
                <th className="px-4 sm:px-5 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm" style={{ borderColor: "var(--border)" }}>
              {topPicks.map((deal) => (
                <tr key={deal.id} className="hover:opacity-90 transition-opacity">
                  <td className="px-4 sm:px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold shrink-0">
                        {deal.companyName.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium truncate" style={{ color: "var(--foreground)" }}>{deal.companyName}</p>
                        <p className="text-xs" style={{ color: "var(--muted)" }}>{deal.stage}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-5 py-3 hidden sm:table-cell">
                    <span className="px-2.5 py-1 border rounded-full text-xs"
                      style={{ background: "var(--input-bg)", color: "var(--muted)", borderColor: "var(--border)" }}
                    >
                      {deal.industry}
                    </span>
                  </td>
                  <td className="px-4 sm:px-5 py-3 text-emerald-500 font-medium">{deal.projectedROI}%</td>
                  <td className="px-4 sm:px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium w-8" style={{ color: "var(--foreground)" }}>{deal.matchScore}%</span>
                      <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--input-bg)" }}>
                        <div 
                          className={`h-full rounded-full ${deal.matchScore >= 90 ? 'bg-emerald-500' : deal.matchScore >= 70 ? 'bg-indigo-500' : 'bg-amber-500'}`} 
                          style={{ width: `${deal.matchScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-5 py-3 text-right">
                    <button 
                      onClick={() => router.push(`/deals/${deal.id}`)}
                      className="px-3 py-1.5 border hover:opacity-80 text-white rounded text-xs font-medium transition-colors"
                      style={{ background: "var(--input-bg)", borderColor: "var(--border)", color: "var(--foreground)" }}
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
