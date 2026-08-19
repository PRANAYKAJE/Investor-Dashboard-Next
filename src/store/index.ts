import { configureStore } from '@reduxjs/toolkit';
import dealReducer from './dealSlice';
import investmentReducer from './investmentSlice'; // <-- Add this import

export const store = configureStore({
  reducer: {
    deals: dealReducer,
    investments: investmentReducer, // <-- Add to reducer object
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;