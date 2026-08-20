"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useChartTheme } from '@/hooks/useChartTheme';

const data = [
  { name: "Technology", value: 45, color: "#6366f1" },
  { name: "Healthcare", value: 25, color: "#10b981" },
  { name: "Fintech", value: 20, color: "#a855f7" },
  { name: "Other", value: 10, color: "#475569" },
];

export function IndustryChart() {
  const { tooltipStyle } = useChartTheme();

  return (
    <div className="h-full w-full min-h-[250px] sm:min-h-[300px] flex flex-col items-center justify-between">
      <div className="w-full h-[200px] sm:h-[220px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius="70%"
              outerRadius="90%"
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  className="hover:opacity-80 transition-opacity duration-200 outline-none"
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={tooltipStyle}
              itemStyle={{ color: "#f8fafc", fontWeight: 500 }}
              formatter={(value) => `${value}%`}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>100%</span>
          <span className="text-xs" style={{ color: "var(--muted)" }}>Total</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-x-3 sm:gap-x-4 gap-y-2 text-xs px-2" style={{ color: "var(--muted)" }}>
        {data.map((item) => (
          <div key={item.name} className="flex items-center">
            <span
              className="w-2.5 h-2.5 rounded-full mr-2 shadow-sm"
              style={{ backgroundColor: item.color }}
            ></span>
            <span className="font-medium" style={{ color: "var(--foreground)" }}>{item.name}</span>
            <span className="ml-1">({item.value}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}
