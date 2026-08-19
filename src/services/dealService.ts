import { mockDeals } from "@/utils/dummyData/deals";
import { Deal, RiskLevel } from "@/types/deal";

// Simulate network delay between 300ms and 800ms
const delay = () =>
  new Promise((resolve) => setTimeout(resolve, Math.random() * 500 + 300));

export interface DealFilters {
  search?: string;
  industry?: string;
  riskLevel?: RiskLevel | "Any Risk";
  sortBy?: "Best Match" | "Highest ROI" | "Newest";
  page?: number;
  limit?: number;
}

export const dealService = {
  async getDeals(
    filters: DealFilters = {},
  ): Promise<{ data: Deal[]; total: number }> {
    await delay(); // Simulate network latency

    let results = [...mockDeals];

    // 1. Text Search
    if (filters.search) {
      const query = filters.search.toLowerCase();
      results = results.filter(
        (d) =>
          d.companyName.toLowerCase().includes(query) ||
          d.industry.toLowerCase().includes(query) ||
          d.tagline.toLowerCase().includes(query),
      );
    }

    // 2. Industry Filter
    if (filters.industry && filters.industry !== "All Industries") {
      results = results.filter((d) => d.industry === filters.industry);
    }

    // 3. Risk Filter
    if (filters.riskLevel && filters.riskLevel !== "Any Risk") {
      results = results.filter((d) => d.riskLevel === filters.riskLevel);
    }

    // 4. Sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "Highest ROI":
          results.sort((a, b) => b.projectedROI - a.projectedROI);
          break;
        case "Newest":
          results.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          );
          break;
        case "Best Match":
        default:
          results.sort((a, b) => b.matchScore - a.matchScore);
          break;
      }
    } else {
      // Default to Best Match
      results.sort((a, b) => b.matchScore - a.matchScore);
    }

    // 5. Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 12;
    const startIndex = (page - 1) * limit;
    const paginatedData = results.slice(startIndex, startIndex + limit);

    return {
      data: paginatedData,
      total: results.length,
    };
  },

  async getDealById(id: string): Promise<Deal> {
    await delay();
    const deal = mockDeals.find((d) => d.id === id);
    if (!deal) throw new Error("Deal not found");
    return deal;
  },

  // Add this method to your existing `dealService` object
  async getDealsByIds(ids: string[]): Promise<Deal[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = mockDeals.filter((d) => ids.includes(d.id));
        resolve(results);
      }, 400); // Slight delay for realism
    });
  },
};
