import { Investor } from '@/types/investor';

export const mockInvestors: Investor[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `inv-${i + 1}`,
  name: `Investor ${i + 1}`,
  avatar: `https://ui-avatars.com/api/?name=Investor+${i + 1}&background=random`,
  type: i % 3 === 0 ? 'VC' : i % 2 === 0 ? 'Institutional' : 'Individual',
  totalInvestments: Number((Math.random() * 100 + 5).toFixed(1)),
  activeDealsCount: Math.floor(Math.random() * 20 + 1),
  preferredIndustries: ['SaaS', 'Fintech', 'Cleantech'].slice(0, Math.floor(Math.random() * 3 + 1)),
  riskTolerance: i % 2 === 0 ? 'Moderate' : 'High'
}));