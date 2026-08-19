"use client";

import { Provider } from "react-redux";
import { store } from "./index";

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  // Ensure you are returning valid JSX with the <Provider> tags
  return <Provider store={store}>{children}</Provider>;
}
