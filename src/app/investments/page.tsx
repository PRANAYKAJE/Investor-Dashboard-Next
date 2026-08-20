"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { hydrateInvestments } from "@/store/investmentSlice";
import { dealService } from "@/services/dealService";
import { Deal } from "@/types/deal";
import { DealCard } from "@/components/dashboard/DealCard";
import { Loader2, Bookmark } from "lucide-react";
import Link from "next/link";

export default function InvestmentsPage() {
  const dispatch = useAppDispatch();
  const { savedDealIds, isHydrated } = useAppSelector(state => state.investments);
  
  const [savedDeals, setSavedDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isHydrated) {
      dispatch(hydrateInvestments());
    }
  }, [dispatch, isHydrated]);

  useEffect(() => {
    const fetchDeals = async () => {
      if (!isHydrated) return;
      
      setLoading(true);
      if (savedDealIds.length > 0) {
        const data = await dealService.getDealsByIds(savedDealIds);
        setSavedDeals(data);
      } else {
        setSavedDeals([]);
      }
      setLoading(false);
    };

    fetchDeals();
  }, [savedDealIds, isHydrated]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>My Saved Investment</h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>Track and manage your bookmarked investment opportunities.</p>
      </div>

      <div className="flex items-center justify-between border rounded-xl px-5 py-4 mb-6 shadow-sm"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center text-indigo-400 font-medium">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center mr-3">
            <Bookmark className="w-4 h-4" />
          </div>
          Saved Interests
        </div>
        <span className="bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 py-1 px-3 rounded-full text-xs font-semibold tracking-wide">
          {savedDealIds.length} {savedDealIds.length === 1 ? 'Deal' : 'Deals'}
        </span>
      </div>

      {loading || !isHydrated ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : savedDeals.length === 0 ? (
        <div className="border border-dashed rounded-xl p-12 text-center flex flex-col items-center"
          style={{ background: "var(--card)", borderColor: "var(--border)" }}
        >
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-sm border"
            style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}
          >
            <Bookmark className="w-8 h-8" style={{ color: "var(--muted)" }} />
          </div>
          <h3 className="text-lg font-medium mb-2" style={{ color: "var(--foreground)" }}>No saved deals yet</h3>
          <p className="text-sm max-w-sm mb-6" style={{ color: "var(--muted)" }}>
            Explore the deal pipeline and bookmark companies you are interested in tracking.
          </p>
          <Link 
            href="/explorer" 
            className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg transition-all shadow-lg shadow-indigo-500/20 active:scale-95 inline-block"
          >
            Explore Deals
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {savedDeals.map(deal => (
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
