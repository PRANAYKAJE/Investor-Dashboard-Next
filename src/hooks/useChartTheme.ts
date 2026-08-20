"use client";

import { useTheme } from "@/components/layout/ThemeProvider";

export function useChartTheme() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return {
    tooltipStyle: {
      backgroundColor: isDark ? "#1e293b" : "#ffffff",
      borderColor: isDark ? "#334155" : "#e2e8f0",
      color: isDark ? "#f8fafc" : "#0f172a",
      borderRadius: "8px",
      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    },
    tooltipLabelStyle: {
      color: isDark ? "#94a3b8" : "#64748b",
      marginBottom: "4px",
    },
    gridColor: isDark ? "#334155" : "#e2e8f0",
    axisTickColor: isDark ? "#94a3b8" : "#64748b",
    cursorFill: isDark ? "#334155" : "#e2e8f0",
  };
}
