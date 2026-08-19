import { Deal, RiskLevel, ThemeColor, DealStatus } from '@/types/deal';

// 1. Handcrafted featured deals (From our UI)
const featuredDeals: Deal[] = [
  {
    id: 'deal-001', companyName: 'Nexus Tech', tagline: 'Enterprise AI Solutions',
    industry: 'SaaS', stage: 'Series A', targetRaise: 5.0, projectedROI: 24.5,
    valuation: 25.0, riskLevel: 'Moderate', status: 'Active', themeColor: 'indigo',
    matchScore: 98, description: 'B2B platform leveraging LLMs for workflow automation.',
    foundedYear: 2022, createdAt: new Date().toISOString()
  },
  {
    id: 'deal-002', companyName: 'GreenEnergy Ltd', tagline: 'Next-gen Battery Tech',
    industry: 'Cleantech', stage: 'Seed', targetRaise: 2.0, projectedROI: 18.0,
    valuation: 10.0, riskLevel: 'Low', status: 'Active', themeColor: 'emerald',
    matchScore: 92, description: 'Solid-state battery manufacturing for EVs.',
    foundedYear: 2023, createdAt: new Date().toISOString()
  },
  {
    id: 'deal-003', companyName: 'HealthSync', tagline: 'Telemedicine Platform',
    industry: 'Health', stage: 'Series B', targetRaise: 12.5, projectedROI: 32.0,
    valuation: 80.0, riskLevel: 'High', status: 'Active', themeColor: 'purple',
    matchScore: 85, description: 'Connecting rural patients with global specialists.',
    foundedYear: 2020, createdAt: new Date().toISOString()
  }
];

// 2. Procedural Data Generator for the remaining 70+ deals
const industries = ['Fintech', 'SaaS', 'Healthcare', 'EdTech', 'Cleantech', 'E-commerce', 'Web3'];
const stages = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C'];
const risks: RiskLevel[] = ['Low', 'Moderate', 'High'];
const themes: ThemeColor[] = ['indigo', 'emerald', 'purple', 'blue', 'amber', 'rose'];
const prefixes = ['Aero', 'Block', 'Cloud', 'Data', 'Eco', 'Fin', 'Health', 'Neuro', 'Quantum', 'Smart'];
const suffixes = ['AI', 'Tech', 'Labs', 'Dynamics', 'Solutions', 'Systems', 'Networks', 'Pay', 'Sync', 'Hub'];

const generateDeals = (count: number): Deal[] => {
  return Array.from({ length: count }).map((_, i) => {
    const id = `deal-${(i + 4).toString().padStart(3, '0')}`;
    const industry = industries[Math.floor(Math.random() * industries.length)];
    const targetRaise = Number((Math.random() * 15 + 0.5).toFixed(1));
    
    return {
      id,
      companyName: `${prefixes[Math.floor(Math.random() * prefixes.length)]}${suffixes[Math.floor(Math.random() * suffixes.length)]}`,
      tagline: `Innovative ${industry} solutions for the modern world.`,
      industry,
      stage: stages[Math.floor(Math.random() * stages.length)],
      targetRaise,
      projectedROI: Number((Math.random() * 30 + 5).toFixed(1)),
      valuation: Number((targetRaise * (Math.random() * 5 + 3)).toFixed(1)),
      riskLevel: risks[Math.floor(Math.random() * risks.length)],
      status: Math.random() > 0.8 ? 'Pending' : 'Active',
      themeColor: themes[Math.floor(Math.random() * themes.length)],
      matchScore: Math.floor(Math.random() * 40 + 50), // 50-90 score
      description: `A fast-growing ${industry} startup disrupting the market.`,
      foundedYear: Math.floor(Math.random() * 5 + 2018),
      createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString()
    };
  });
};

export const mockDeals: Deal[] = [...featuredDeals, ...generateDeals(72)]; // Total 75 Deals