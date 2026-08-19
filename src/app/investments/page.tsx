"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { hydrateInvestments } from "@/store/investmentSlice";
import { dealService } from "@/services/dealService";
import { Deal } from "@/types/deal";
import { DealCard } from "@/components/dashboard/DealCard";
import { Loader2, Bookmark, FolderOpen } from "lucide-react";
import Link from "next/link";

export default function InvestmentsPage() {
  const dispatch = useAppDispatch();
  const { savedDealIds, isHydrated } = useAppSelector(state => state.investments);
  
  const [savedDeals, setSavedDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Sync from LocalStorage on mount
  useEffect(() => {
    if (!isHydrated) {
      dispatch(hydrateInvestments());
    }
  }, [dispatch, isHydrated]);

  // 2. Fetch full deal data for the saved IDs
  useEffect(() => {
    const fetchDeals = async () => {
      // Don't attempt to fetch until we've read localStorage
      if (!isHydrated) return;
      
      setLoading(true);
      if (savedDealIds.length > 0) {
        // This method must exist in src/services/dealService.ts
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
        <h1 className="text-2xl font-bold text-white tracking-tight">My Pipeline</h1>
        <p className="text-sm text-slate-400 mt-1">Manage your saved interests and active investments.</p>
      </div>

      <div className="flex border-b border-slate-700/50 mb-6">
        <button className="px-6 py-3 font-medium text-sm text-indigo-400 border-b-2 border-indigo-500 flex items-center">
          <Bookmark className="w-4 h-4 mr-2" /> Saved Interests ({savedDealIds.length})
        </button>
        <button className="px-6 py-3 font-medium text-sm text-slate-400 hover:text-white transition-colors flex items-center opacity-50 cursor-not-allowed" title="Coming soon">
          <FolderOpen className="w-4 h-4 mr-2" /> Active Portfolio (0)
        </button>
      </div>

      {loading || !isHydrated ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : savedDeals.length === 0 ? (
        <div className="bg-slate-800/50 border border-slate-700/50 border-dashed rounded-xl p-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <Bookmark className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">No saved deals yet</h3>
          <p className="text-slate-400 text-sm max-w-sm mb-6">
            Explore the deal pipeline and bookmark companies you are interested in tracking.
          </p>
          <Link 
            href="/explorer" 
            className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg transition-colors inline-block"
          >
            Explore Deals
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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