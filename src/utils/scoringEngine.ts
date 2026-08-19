import { Deal, RiskLevel } from '@/types/deal';
import { UserPreferences } from '@/hooks/useRecommendationEngine';

/**
 * Pure function to calculate a deal's match score against user preferences.
 * Extracted from React hooks to ensure testability and separation of concerns.
 */
export function calculateMatchScore(deal: Deal, preferences: UserPreferences): number {
  let score = 0;

  // 1. Industry Match (Max 30 points)
  if (preferences.preferredIndustries.includes(deal.industry)) {
    score += 30;
  }

  // 2. Risk Match Matrix (Max 30 points)
  const riskScores: Record<RiskLevel, Record<RiskLevel, number>> = {
    'Low': { 'Low': 30, 'Moderate': 15, 'High': 0 },
    'Moderate': { 'Low': 20, 'Moderate': 30, 'High': 10 },
    'High': { 'Low': 5, 'Moderate': 15, 'High': 30 }
  };
  score += riskScores[preferences.riskTolerance][deal.riskLevel] || 0;

  // 3. Budget Compatibility (Max 20 points)
  if (deal.targetRaise <= preferences.maxBudget) {
    score += 20; // Perfect budget fit
  } else if (deal.targetRaise <= preferences.maxBudget * 1.5) {
    score += 10; // Stretch budget
  }

  // 4. ROI Attractiveness (Max 20 points)
  if (deal.projectedROI >= preferences.targetROI * 1.5) {
    score += 20; // Exceptionally high ROI
  } else if (deal.projectedROI >= preferences.targetROI) {
    score += 15; // Meets expectations
  } else if (deal.projectedROI >= preferences.targetROI * 0.8) {
    score += 10; // Close to expectations
  }

  // Ensure score stays between 0 and 100
  return Math.min(100, Math.round(score));
}