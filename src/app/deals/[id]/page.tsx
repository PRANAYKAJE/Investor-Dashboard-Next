"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, Bookmark, ExternalLink, Download, Loader2, 
  Building2, Users, Target, ShieldAlert, TrendingUp, Calendar, Globe, AlertTriangle, CheckCircle2
} from "lucide-react";
import { Deal } from "@/types/deal";
import { dealService } from "@/services/dealService";
import { ProjectionChart } from "@/components/dashboard/ProjectionChart";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleBookmark } from "@/store/investmentSlice";

export default function DealDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const dealId = params.id as string;

  const dispatch = useAppDispatch();
  const savedDealIds = useAppSelector((state) => state.investments.savedDealIds);
  const isSaved = savedDealIds.includes(dealId);

  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'financials' | 'risk'>('overview');

  useEffect(() => {
    const fetchDealData = async () => {
      try {
        setLoading(true);
        const data = await dealService.getDealById(dealId);
        setDeal(data);
      } catch (err) {
        setError("Failed to load deal details. It may no longer exist.");
      } finally {
        setLoading(false);
      }
    };

    if (dealId) fetchDealData();
  }, [dealId]);

  if (loading) return <div className="flex h-[80vh] items-center justify-center"><Loader2 className="w-8 h-8 text-indigo-500 animate-spin" /></div>;
  if (error || !deal) return <div className="text-center text-red-400 py-12">{error}</div>;

  const initial = deal.companyName.charAt(0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto pb-12">

      <button 
        onClick={() => router.back()} 
        className="flex items-center text-sm hover:opacity-80 transition-opacity mb-2 group"
        style={{ color: "var(--muted)" }}
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      <div className="backdrop-blur-xl rounded-2xl border overflow-hidden shadow-lg relative"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <div className={`h-32 bg-gradient-to-r from-${deal.themeColor}-600/40 via-${deal.themeColor}-500/20 to-slate-900`}></div>

        <div className="px-4 sm:px-8 pb-8 pt-0 relative flex flex-col md:flex-row gap-4 sm:gap-6 items-start md:items-end">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center font-bold text-3xl sm:text-4xl text-white shadow-2xl -mt-10 sm:-mt-12 relative z-10 ring-4 ring-slate-900/50 shrink-0">
            {initial}
          </div>

          <div className="flex-1 mt-2 md:mt-0 min-w-0">
            <div className="flex flex-wrap gap-2 mb-2.5">
              <span className="px-2.5 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-md text-xs font-semibold tracking-wider uppercase">{deal.stage}</span>
              <span className="px-2.5 py-1 border rounded-md text-xs font-semibold tracking-wider uppercase" style={{ background: "var(--input-bg)", color: "var(--muted)", borderColor: "var(--border)" }}>{deal.industry}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-1.5 tracking-tight" style={{ color: "var(--foreground)" }}>{deal.companyName}</h1>
            <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--muted)" }}>{deal.tagline}</p>
          </div>

          <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
            <button 
              onClick={() => dispatch(toggleBookmark(dealId))}
              className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl flex items-center justify-center font-medium transition-all active:scale-95 ${
                isSaved 
                  ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/50 hover:bg-indigo-500/30' 
                  : 'border hover:opacity-80'
              }`}
              style={!isSaved ? { background: "var(--input-bg)", color: "var(--foreground)", borderColor: "var(--border)" } : undefined}
            >
              <Bookmark className="w-4 h-4 mr-2" fill={isSaved ? "currentColor" : "none"} /> 
              {isSaved ? "Saved" : "Save Deal"}
            </button>
            <button className="flex-1 md:flex-none px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 transition-all active:scale-95">
              Express Interest
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        <div className="lg:col-span-2 flex flex-col space-y-6">
          <div className="flex p-1 border rounded-xl w-fit overflow-x-auto"
            style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}
          >
            {['overview', 'financials', 'risk'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 sm:px-6 py-2.5 font-medium text-sm capitalize rounded-lg transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab 
                    ? 'shadow-sm' 
                    : 'hover:opacity-80'
                }`}
                style={activeTab === tab 
                  ? { background: "var(--card)", color: "var(--foreground)" }
                  : { color: "var(--muted)" }
                }
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="p-5 sm:p-7 rounded-2xl border animate-in fade-in slide-in-from-bottom-2"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <h3 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>About the Company</h3>
              <p className="leading-relaxed text-base" style={{ color: "var(--foreground)" }}>{deal.description}</p>
              <p className="leading-relaxed text-base mt-4" style={{ color: "var(--foreground)" }}>
                The team has strong domain expertise and a proven track record of scaling similar ventures. They are uniquely positioned to capture a significant share of the expanding market.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-6 border-t" style={{ borderColor: "var(--border)" }}>
                <div className="p-4 rounded-xl border" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
                  <div className="flex items-center mb-2" style={{ color: "var(--muted)" }}><Calendar className="w-4 h-4 mr-2 text-indigo-400" /> Founded</div>
                  <p className="font-semibold text-lg" style={{ color: "var(--foreground)" }}>{deal.foundedYear}</p>
                </div>
                <div className="p-4 rounded-xl border" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
                  <div className="flex items-center mb-2" style={{ color: "var(--muted)" }}><Users className="w-4 h-4 mr-2 text-emerald-400" /> Team Size</div>
                  <p className="font-semibold text-lg" style={{ color: "var(--foreground)" }}>45-100</p>
                </div>
                <div className="p-4 rounded-xl border flex flex-col justify-between" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
                  <div className="flex items-center mb-2" style={{ color: "var(--muted)" }}><Globe className="w-4 h-4 mr-2 text-blue-400" /> Website</div>
                  <a href="#" className="text-indigo-400 hover:text-indigo-300 hover:underline font-medium flex items-center">
                    Visit portal <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'financials' && (
            <div className="p-5 sm:p-7 rounded-2xl border animate-in fade-in slide-in-from-bottom-2"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
                <div>
                  <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>ROI Projections</h3>
                  <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>5-Year estimated growth based on current burn rate.</p>
                </div>
                <button className="flex items-center text-xs font-medium border px-3 py-1.5 rounded-lg transition-colors shrink-0"
                  style={{ background: "var(--input-bg)", color: "var(--foreground)", borderColor: "var(--border)" }}
                >
                  <Download className="w-3.5 h-3.5 mr-1.5" /> Export Data
                </button>
              </div>
              <ProjectionChart />
            </div>
          )}

          {activeTab === 'risk' && (
            <div className="p-5 sm:p-7 rounded-2xl border animate-in fade-in slide-in-from-bottom-2"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <h3 className="text-xl font-bold mb-6" style={{ color: "var(--foreground)" }}>Risk Assessment</h3>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border transition-colors"
                  style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold flex items-center" style={{ color: "var(--foreground)" }}>
                      <AlertTriangle className="w-4 h-4 mr-2 text-amber-500" /> Market Execution
                    </h4>
                    <span className="px-2.5 py-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-md text-xs font-semibold">Moderate Risk</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>Competitors entering the space quickly. Requires aggressive marketing spend and strategic partnerships to maintain moat.</p>
                </div>
                
                <div className="p-5 rounded-xl border transition-colors"
                  style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold flex items-center" style={{ color: "var(--foreground)" }}>
                      <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" /> Technology Scalability
                    </h4>
                    <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-md text-xs font-semibold">Low Risk</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>Core IP is secured with multiple utility patents. The cloud architecture is highly scalable and has been stress-tested for 10x current load.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl border sticky top-6"
            style={{ background: "var(--card)", borderColor: "var(--border)" }}
          >
            <h3 className="text-lg font-bold mb-5" style={{ color: "var(--foreground)" }}>Deal Metrics</h3>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-4 rounded-xl border" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
                <div className="flex items-center mb-1.5" style={{ color: "var(--muted)" }}>
                  <Target className="w-3.5 h-3.5 mr-1.5" /> 
                  <span className="text-xs font-medium">Target Raise</span>
                </div>
                <div className="text-lg font-bold" style={{ color: "var(--foreground)" }}>${deal.targetRaise}M</div>
              </div>

              <div className="p-4 rounded-xl border" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
                <div className="flex items-center mb-1.5" style={{ color: "var(--muted)" }}>
                  <TrendingUp className="w-3.5 h-3.5 mr-1.5" /> 
                  <span className="text-xs font-medium">Proj. ROI</span>
                </div>
                <div className="text-lg font-bold text-emerald-400">{deal.projectedROI}%</div>
              </div>

              <div className="p-4 rounded-xl border" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
                <div className="flex items-center mb-1.5" style={{ color: "var(--muted)" }}>
                  <Building2 className="w-3.5 h-3.5 mr-1.5" /> 
                  <span className="text-xs font-medium">Valuation</span>
                </div>
                <div className="text-lg font-bold" style={{ color: "var(--foreground)" }}>${deal.valuation}M</div>
              </div>

              <div className="p-4 rounded-xl border" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
                <div className="flex items-center mb-1.5" style={{ color: "var(--muted)" }}>
                  <ShieldAlert className="w-3.5 h-3.5 mr-1.5" /> 
                  <span className="text-xs font-medium">Risk Level</span>
                </div>
                <div className={`text-lg font-bold ${deal.riskLevel === 'High' ? 'text-red-400' : deal.riskLevel === 'Low' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {deal.riskLevel}
                </div>
              </div>
            </div>

            <div className="pt-5 border-t" style={{ borderColor: "var(--border)" }}>
              <div className="flex justify-between items-end mb-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--muted)" }}>AI Match Score</p>
                  <p className="text-sm mt-0.5" style={{ color: "var(--muted)" }}>Based on your profile</p>
                </div>
                <span className="text-3xl font-extrabold" style={{ color: "var(--foreground)" }}>{deal.matchScore}<span className="text-xl" style={{ color: "var(--muted)" }}>%</span></span>
              </div>
              <div className="h-2.5 w-full rounded-full overflow-hidden border" style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out relative ${
                    deal.matchScore >= 80 ? 'bg-emerald-500' : deal.matchScore >= 50 ? 'bg-indigo-500' : 'bg-amber-500'
                  }`} 
                  style={{ width: `${deal.matchScore}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 w-full h-full rounded-full"></div>
                </div>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}
