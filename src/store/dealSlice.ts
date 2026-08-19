import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Deal } from '@/types/deal';
import { dealService, DealFilters } from '@/services/dealService';

interface DealState {
  items: Deal[];
  total: number;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: DealState = {
  items: [],
  total: 0,
  status: 'idle',
  error: null,
};

export const fetchDeals = createAsyncThunk(
  'deals/fetchDeals',
  async (filters: DealFilters) => {
    const response = await dealService.getDeals(filters);
    return response;
  }
);

const dealSlice = createSlice({
  name: 'deals',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeals.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDeals.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(fetchDeals.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch deals';
      });
  },
});

export default dealSlice.reducer;