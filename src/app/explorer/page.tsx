"use client";

import { useEffect, useState } from "react";
import { Search, Loader2 } from "lucide-react";
// Import our new typed hooks instead of standard react-redux hooks
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchDeals } from "@/store/dealSlice";
import { useDebounce } from "@/hooks/useDebounce";
import { DealCard } from "@/components/dashboard/DealCard";
import { DealFilters } from "@/services/dealService";
import { RiskLevel } from "@/types/deal";

export default function ExplorerPage() {
  // Look how much cleaner this is! No more generic <AppDispatch> brackets here.
  const dispatch = useAppDispatch();
  const {
    items: deals,
    status,
    total,
  } = useAppSelector((state) => state.deals);

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [industry, setIndustry] = useState<string>("All Industries");
  const [riskLevel, setRiskLevel] = useState<RiskLevel | "Any Risk">(
    "Any Risk",
  );
  const [sortBy, setSortBy] = useState<DealFilters["sortBy"]>("Best Match");
  const [page, setPage] = useState(1);

  // Trigger API Simulation on filter change
  useEffect(() => {
    dispatch(
      fetchDeals({
        search: debouncedSearch,
        industry,
        riskLevel,
        sortBy,
        page,
        limit: 12,
      }),
    );
  }, [dispatch, debouncedSearch, industry, riskLevel, sortBy, page]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Deal Explorer
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Discover, filter, and analyze {total > 0 ? total : ""} prospective
          investments.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-slate-800/70 backdrop-blur-md p-4 rounded-xl border border-slate-700/50 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by company name, keywords..."
            className="w-full bg-slate-900 border border-slate-700 text-sm rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-indigo-500 text-white transition-all"
          />
        </div>

        <div className="flex w-full md:w-auto gap-3 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-sm rounded-lg px-3 py-2.5 text-white outline-none min-w-[140px] focus:border-indigo-500"
          >
            <option>All Industries</option>
            <option>Fintech</option>
            <option>SaaS</option>
            <option>Healthcare</option>
            <option>Cleantech</option>
          </select>
          <select
            value={riskLevel}
            onChange={(e) => setRiskLevel(e.target.value as any)}
            className="bg-slate-900 border border-slate-700 text-sm rounded-lg px-3 py-2.5 text-white outline-none min-w-[120px] focus:border-indigo-500"
          >
            <option>Any Risk</option>
            <option>Low</option>
            <option>Moderate</option>
            <option>High</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-slate-900 border border-slate-700 text-sm rounded-lg px-3 py-2.5 text-white outline-none min-w-[150px] focus:border-indigo-500"
          >
            <option>Best Match</option>
            <option>Highest ROI</option>
            <option>Newest</option>
          </select>
        </div>
      </div>

      {/* Grid rendering with Loading State */}
      {status === "loading" ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : status === "failed" ? (
        <div className="text-center text-red-400 py-12">
          Failed to load deals. Please try again.
        </div>
      ) : deals.length === 0 ? (
        <div className="text-center text-slate-400 py-12">
          No deals found matching your criteria.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals.map((deal) => (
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

          {/* Pagination Controls */}
          {total > 12 && (
            <div className="flex justify-center items-center gap-2 mt-8 pb-8">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 rounded bg-slate-800 text-slate-300 disabled:opacity-50 hover:bg-slate-700 text-sm"
              >
                Previous
              </button>
              <span className="text-sm text-slate-400 font-medium px-4">
                Page {page} of {Math.ceil(total / 12)}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= Math.ceil(total / 12)}
                className="px-3 py-1.5 rounded bg-slate-800 text-slate-300 disabled:opacity-50 hover:bg-slate-700 text-sm"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
