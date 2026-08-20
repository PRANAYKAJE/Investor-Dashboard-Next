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

// 1. Import Redux hooks and actions
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleBookmark } from "@/store/investmentSlice";

export default function DealDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const dealId = params.id as string;

  // 2. Setup Redux dispatch and select the saved state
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

      {/* Header Navigation */}
      <button 
        onClick={() => router.back()} 
        className="flex items-center text-sm text-slate-400 hover:text-white transition-colors mb-2 group"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      {/* Enhanced Hero Section */}
      <div className="bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 overflow-hidden shadow-lg relative">
        <div className={`h-32 bg-gradient-to-r from-${deal.themeColor}-600/40 via-${deal.themeColor}-500/20 to-slate-900`}></div>

        <div className="px-8 pb-8 pt-0 relative flex flex-col md:flex-row gap-6 items-start md:items-end">
          <div className="w-24 h-24 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center font-bold text-4xl text-white shadow-2xl -mt-12 relative z-10 ring-4 ring-slate-900/50">
            {initial}
          </div>

          <div className="flex-1 mt-2 md:mt-0">
            <div className="flex flex-wrap gap-2 mb-2.5">
              <span className="px-2.5 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-md text-xs font-semibold tracking-wider uppercase">{deal.stage}</span>
              <span className="px-2.5 py-1 bg-slate-700/50 text-slate-300 border border-slate-600/50 rounded-md text-xs font-semibold tracking-wider uppercase">{deal.industry}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white mb-1.5 tracking-tight">{deal.companyName}</h1>
            <p className="text-slate-400 text-base max-w-2xl">{deal.tagline}</p>
          </div>

          <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
            {/* 3. Make the Save Button interactive and dynamic */}
            <button 
              onClick={() => dispatch(toggleBookmark(dealId))}
              className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl flex items-center justify-center font-medium transition-all active:scale-95 ${
                isSaved 
                  ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/50 hover:bg-indigo-500/30' 
                  : 'bg-slate-700/80 hover:bg-slate-600 border border-slate-600 text-white'
              }`}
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
        
        {/* Main Content Area (2/3 width on large screens) */}
        <div className="lg:col-span-2 flex flex-col space-y-6">
          
          {/* Modern Segmented Tab Navigation */}
          <div className="flex p-1 bg-slate-900/60 border border-slate-800 rounded-xl w-fit">
            {['overview', 'financials', 'risk'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-2.5 font-medium text-sm capitalize rounded-lg transition-all duration-200 ${
                  activeTab === tab 
                    ? 'bg-slate-700 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="bg-slate-800/60 p-7 rounded-2xl border border-slate-700/50 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="text-xl font-bold text-white mb-4">About the Company</h3>
              <p className="text-slate-300 leading-relaxed text-base">{deal.description}</p>
              <p className="text-slate-300 leading-relaxed text-base mt-4">
                The team has strong domain expertise and a proven track record of scaling similar ventures. They are uniquely positioned to capture a significant share of the expanding market.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 mt-6 border-t border-slate-700/50">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="flex items-center text-slate-400 mb-2"><Calendar className="w-4 h-4 mr-2 text-indigo-400" /> Founded</div>
                  <p className="text-white font-semibold text-lg">{deal.foundedYear}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="flex items-center text-slate-400 mb-2"><Users className="w-4 h-4 mr-2 text-emerald-400" /> Team Size</div>
                  <p className="text-white font-semibold text-lg">45-100</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex flex-col justify-between">
                  <div className="flex items-center text-slate-400 mb-2"><Globe className="w-4 h-4 mr-2 text-blue-400" /> Website</div>
                  <a href="#" className="text-indigo-400 hover:text-indigo-300 hover:underline font-medium flex items-center">
                    Visit portal <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Financials Tab */}
          {activeTab === 'financials' && (
            <div className="bg-slate-800/60 p-7 rounded-2xl border border-slate-700/50 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">ROI Projections</h3>
                  <p className="text-sm text-slate-400 mt-1">5-Year estimated growth based on current burn rate.</p>
                </div>
                <button className="flex items-center text-xs font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg transition-colors">
                  <Download className="w-3.5 h-3.5 mr-1.5" /> Export Data
                </button>
              </div>
              <ProjectionChart />
            </div>
          )}

          {/* Risk Tab */}
          {activeTab === 'risk' && (
            <div className="bg-slate-800/60 p-7 rounded-2xl border border-slate-700/50 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="text-xl font-bold text-white mb-6">Risk Assessment</h3>

              <div className="space-y-4">
                <div className="p-5 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-white font-semibold flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-2 text-amber-500" /> Market Execution
                    </h4>
                    <span className="px-2.5 py-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-md text-xs font-semibold">Moderate Risk</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">Competitors entering the space quickly. Requires aggressive marketing spend and strategic partnerships to maintain moat.</p>
                </div>
                
                <div className="p-5 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-white font-semibold flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" /> Technology Scalability
                    </h4>
                    <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-md text-xs font-semibold">Low Risk</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">Core IP is secured with multiple utility patents. The cloud architecture is highly scalable and has been stress-tested for 10x current load.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar (1/3 width) - Always visible */}
        <div className="space-y-6">
          <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/50 sticky top-6">
            <h3 className="text-lg font-bold text-white mb-5">Deal Metrics</h3>

            {/* Transformed into a modern 2x2 grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center text-slate-400 mb-1.5">
                  <Target className="w-3.5 h-3.5 mr-1.5" /> 
                  <span className="text-xs font-medium">Target Raise</span>
                </div>
                <div className="text-lg font-bold text-white">${deal.targetRaise}M</div>
              </div>

              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center text-slate-400 mb-1.5">
                  <TrendingUp className="w-3.5 h-3.5 mr-1.5" /> 
                  <span className="text-xs font-medium">Proj. ROI</span>
                </div>
                <div className="text-lg font-bold text-emerald-400">{deal.projectedROI}%</div>
              </div>

              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center text-slate-400 mb-1.5">
                  <Building2 className="w-3.5 h-3.5 mr-1.5" /> 
                  <span className="text-xs font-medium">Valuation</span>
                </div>
                <div className="text-lg font-bold text-white">${deal.valuation}M</div>
              </div>

              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center text-slate-400 mb-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 mr-1.5" /> 
                  <span className="text-xs font-medium">Risk Level</span>
                </div>
                <div className={`text-lg font-bold ${deal.riskLevel === 'High' ? 'text-red-400' : deal.riskLevel === 'Low' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {deal.riskLevel}
                </div>
              </div>
            </div>

            {/* Enhanced Match Score Section */}
            <div className="pt-5 border-t border-slate-700/50">
              <div className="flex justify-between items-end mb-3">
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">AI Match Score</p>
                  <p className="text-sm text-slate-500 mt-0.5">Based on your profile</p>
                </div>
                <span className="text-3xl font-extrabold text-white">{deal.matchScore}<span className="text-xl text-slate-500">%</span></span>
              </div>
              <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out relative ${
                    deal.matchScore >= 80 ? 'bg-emerald-500' : deal.matchScore >= 50 ? 'bg-indigo-500' : 'bg-amber-500'
                  }`} 
                  style={{ width: `${deal.matchScore}%` }}
                >
                  {/* Subtle inner glow for the progress bar */}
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