import { useMemo } from 'react';
import { Deal, RiskLevel } from '@/types/deal';
import { calculateMatchScore } from '@/utils/helpers/scoringEngine';

export interface UserPreferences {
  preferredIndustries: string[];
  riskTolerance: RiskLevel;
  maxBudget: number; // in millions
  targetROI: number; // percentage
}

export function useRecommendationEngine(deals: Deal[], preferences: UserPreferences) {
  const recommendedDeals = useMemo(() => {
    if (!deals || deals.length === 0) return [];

    // Map through deals and apply the pure business logic function
    const scoredDeals = deals.map(deal => ({
      ...deal,
      matchScore: calculateMatchScore(deal, preferences)
    }));

    // Sort descending: Highest scores first
    return scoredDeals.sort((a, b) => b.matchScore - a.matchScore);
  }, [deals, preferences]); // Dependency array: only recalculate if inputs change

  return recommendedDeals;
}