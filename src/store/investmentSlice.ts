import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface InvestmentState {
  savedDealIds: string[];
  investedDealIds: string[];
  isHydrated: boolean;
}

const initialState: InvestmentState = {
  savedDealIds: [],
  investedDealIds: [],
  isHydrated: false,
};

const investmentSlice = createSlice({
  name: "investments",
  initialState,
  reducers: {
    hydrateInvestments: (state) => {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("savedDealIds");
        const invested = localStorage.getItem("investedDealIds");
        if (saved) state.savedDealIds = JSON.parse(saved);
        if (invested) state.investedDealIds = JSON.parse(invested);
      }
      state.isHydrated = true;
    },
    // Fix: Explicitly define the PayloadAction type as <string>
    toggleBookmark: (state, action: PayloadAction<string>) => {
      const dealId = action.payload;
      if (state.savedDealIds.includes(dealId)) {
        state.savedDealIds = state.savedDealIds.filter((id) => id !== dealId);
      } else {
        state.savedDealIds.push(dealId);
      }
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "savedDealIds",
          JSON.stringify(state.savedDealIds),
        );
      }
    },
    // Fix: Explicitly define the PayloadAction type as <string>
    investInDeal: (state, action: PayloadAction<string>) => {
      const dealId = action.payload;
      if (!state.investedDealIds.includes(dealId)) {
        state.investedDealIds.push(dealId);
        if (typeof window !== "undefined") {
          localStorage.setItem(
            "investedDealIds",
            JSON.stringify(state.investedDealIds),
          );
        }
      }
    },
  },
});

export const { hydrateInvestments, toggleBookmark, investInDeal } =
  investmentSlice.actions;
export default investmentSlice.reducer;
