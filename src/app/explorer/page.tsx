"use client";

import { useEffect, useState } from "react";
import { Search, Loader2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchDeals } from "@/store/dealSlice";
import { useDebounce } from "@/hooks/useDebounce";
import { DealCard } from "@/components/dashboard/DealCard";
import { DealFilters } from "@/services/dealService";
import { RiskLevel } from "@/types/deal";

export default function ExplorerPage() {
  const dispatch = useAppDispatch();
  const {
    items: deals,
    status,
    total,
  } = useAppSelector((state) => state.deals);

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [industry, setIndustry] = useState<string>("All Industries");
  const [riskLevel, setRiskLevel] = useState<RiskLevel | "Any Risk">("Any Risk");
  const [sortBy, setSortBy] = useState<DealFilters["sortBy"]>("Best Match");
  const [page, setPage] = useState(1);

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
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
          Deal Explorer
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          Discover, filter, and analyze {total > 0 ? total : ""} prospective investments.
        </p>
      </div>

      <div className="backdrop-blur-md p-4 rounded-xl border shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: "var(--muted)" }} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by company name, keywords..."
            className="w-full border text-sm rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-indigo-500 transition-all"
            style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
          />
        </div>

        <div className="flex w-full md:w-auto gap-3 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="border text-sm rounded-lg px-3 py-2.5 outline-none min-w-[140px] focus:border-indigo-500"
            style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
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
            className="border text-sm rounded-lg px-3 py-2.5 outline-none min-w-[120px] focus:border-indigo-500"
            style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
          >
            <option>Any Risk</option>
            <option>Low</option>
            <option>Moderate</option>
            <option>High</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="border text-sm rounded-lg px-3 py-2.5 outline-none min-w-[150px] focus:border-indigo-500"
            style={{ background: "var(--input-bg)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
          >
            <option>Best Match</option>
            <option>Highest ROI</option>
            <option>Newest</option>
          </select>
        </div>
      </div>

      {status === "loading" ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : status === "failed" ? (
        <div className="text-center text-red-400 py-12">
          Failed to load deals. Please try again.
        </div>
      ) : deals.length === 0 ? (
        <div className="text-center py-12" style={{ color: "var(--muted)" }}>
          No deals found matching your criteria.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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

          {total > 12 && (
            <div className="flex justify-center items-center gap-2 mt-8 pb-8">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 rounded disabled:opacity-50 text-sm transition-colors"
                style={{ background: "var(--input-bg)", color: "var(--foreground)" }}
              >
                Previous
              </button>
              <span className="text-sm font-medium px-4" style={{ color: "var(--muted)" }}>
                Page {page} of {Math.ceil(total / 12)}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= Math.ceil(total / 12)}
                className="px-3 py-1.5 rounded disabled:opacity-50 text-sm transition-colors"
                style={{ background: "var(--input-bg)", color: "var(--foreground)" }}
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
