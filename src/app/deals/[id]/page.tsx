"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, Bookmark, ExternalLink, Download, Loader2, 
  Building2, Users, Target, ShieldAlert, TrendingUp 
} from "lucide-react";
import { Deal } from "@/types/deal";
import { dealService } from "@/services/dealService";
import { ProjectionChart } from "@/components/dashboard/ProjectionChart";

export default function DealDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const dealId = params.id as string;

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
      <button onClick={() => router.back()} className="flex items-center text-sm text-slate-400 hover:text-white transition-colors mb-2">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Explorer
      </button>

      {/* Hero Section */}
      <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden shadow-sm relative">
        <div className={`h-32 bg-gradient-to-r from-${deal.themeColor}-500/30 to-slate-900`}></div>
        
        <div className="px-8 pb-8 pt-0 relative flex flex-col md:flex-row gap-6 items-start md:items-end">
          <div className="w-24 h-24 rounded-xl bg-slate-900 border-4 border-slate-800 flex items-center justify-center font-bold text-4xl text-white shadow-xl -mt-12 relative z-10">
            {initial}
          </div>
          
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 rounded text-xs font-semibold tracking-wider">{deal.stage}</span>
              <span className="px-2.5 py-1 bg-slate-700 text-slate-300 rounded text-xs font-semibold tracking-wider">{deal.industry}</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-1">{deal.companyName}</h1>
            <p className="text-slate-400 text-lg">{deal.tagline}</p>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
            <button className="flex-1 md:flex-none px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center justify-center transition-colors">
              <Bookmark className="w-4 h-4 mr-2" /> Save
            </button>
            <button className="flex-1 md:flex-none px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg shadow-lg shadow-indigo-500/20 transition-all">
              Express Interest
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-slate-700/50">
        {['overview', 'financials', 'risk'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-3 font-medium text-sm capitalize transition-colors relative ${
              activeTab === tab ? 'text-indigo-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full"></div>}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Content Area (2/3 width on large screens) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="bg-slate-800/70 p-6 rounded-xl border border-slate-700/50 animate-in fade-in">
              <h3 className="text-xl font-bold text-white mb-4">About the Company</h3>
              <p className="text-slate-300 leading-relaxed mb-6">{deal.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-slate-700/50">
                <div>
                  <div className="flex items-center text-slate-400 mb-1"><Building2 className="w-4 h-4 mr-2" /> Founded</div>
                  <p className="text-white font-medium">{deal.foundedYear}</p>
                </div>
                <div>
                  <div className="flex items-center text-slate-400 mb-1"><Users className="w-4 h-4 mr-2" /> Team Size</div>
                  <p className="text-white font-medium">45-100</p>
                </div>
                <div>
                  <div className="flex items-center text-slate-400 mb-1"><ExternalLink className="w-4 h-4 mr-2" /> Website</div>
                  <a href="#" className="text-indigo-400 hover:underline font-medium">Visit site</a>
                </div>
              </div>
            </div>
          )}

          {/* Financials Tab */}
          {activeTab === 'financials' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-slate-800/70 p-6 rounded-xl border border-slate-700/50">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white">ROI Projections (5 Year)</h3>
                  <button className="text-slate-400 hover:text-white"><Download className="w-5 h-5" /></button>
                </div>
                <ProjectionChart />
              </div>
            </div>
          )}

          {/* Risk Tab */}
          {activeTab === 'risk' && (
            <div className="bg-slate-800/70 p-6 rounded-xl border border-slate-700/50 animate-in fade-in">
              <h3 className="text-xl font-bold text-white mb-6">Risk Assessment</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-white font-medium">Market Execution Risk</h4>
                    <span className="text-amber-500 text-sm font-medium">Moderate</span>
                  </div>
                  <p className="text-sm text-slate-400">Competitors entering the space quickly. Requires aggressive marketing spend.</p>
                </div>
                <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-white font-medium">Technology Risk</h4>
                    <span className="text-emerald-500 text-sm font-medium">Low</span>
                  </div>
                  <p className="text-sm text-slate-400">Core IP is secured with patents. Architecture is scalable and tested.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar (1/3 width) - Always visible */}
        <div className="space-y-6">
          <div className="bg-slate-800/70 p-6 rounded-xl border border-slate-700/50">
            <h3 className="text-lg font-bold text-white mb-4">Deal Metrics</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                <div className="flex items-center text-slate-400"><Target className="w-4 h-4 mr-2" /> Target Raise</div>
                <div className="text-white font-bold">${deal.targetRaise}M</div>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                <div className="flex items-center text-slate-400"><TrendingUp className="w-4 h-4 mr-2" /> Proj. ROI</div>
                <div className="text-emerald-500 font-bold">{deal.projectedROI}%</div>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                <div className="flex items-center text-slate-400"><Building2 className="w-4 h-4 mr-2" /> Valuation</div>
                <div className="text-white font-bold">${deal.valuation}M</div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center text-slate-400"><ShieldAlert className="w-4 h-4 mr-2" /> Risk Level</div>
                <div className={`font-bold ${deal.riskLevel === 'High' ? 'text-red-500' : deal.riskLevel === 'Low' ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {deal.riskLevel}
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-700/50">
              <p className="text-xs text-slate-400 mb-2">Match Score</p>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-white">{deal.matchScore}%</span>
                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${deal.matchScore}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}