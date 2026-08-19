export interface Investor {
  id: string;
  name: string;
  avatar: string;
  type: 'Individual' | 'Institutional' | 'VC';
  totalInvestments: number; // in millions
  activeDealsCount: number;
  preferredIndustries: string[];
  riskTolerance: 'Low' | 'Moderate' | 'High';
}