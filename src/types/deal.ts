export type RiskLevel = 'Low' | 'Moderate' | 'High';
export type DealStatus = 'Active' | 'Pending' | 'Closed';
export type ThemeColor = 'indigo' | 'emerald' | 'purple' | 'blue' | 'amber' | 'rose';

export interface Deal {
  id: string;
  companyName: string;
  tagline: string;
  industry: string;
  stage: string;
  targetRaise: number; // in millions
  projectedROI: number; // percentage
  valuation: number; // in millions
  riskLevel: RiskLevel;
  status: DealStatus;
  themeColor: ThemeColor;
  matchScore: number;
  description: string;
  foundedYear: number;
  createdAt: string;
}