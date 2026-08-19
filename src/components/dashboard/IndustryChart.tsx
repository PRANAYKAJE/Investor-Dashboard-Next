"use client"; // Required for Recharts in Next.js App Router

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

// Data representing portfolio distribution by industry
const data = [
  { name: "Technology", value: 45, color: "#6366f1" }, // Indigo 500
  { name: "Healthcare", value: 25, color: "#10b981" }, // Emerald 500
  { name: "Fintech", value: 20, color: "#a855f7" }, // Purple 500
  { name: "Other", value: 10, color: "#475569" }, // Slate 600
];

export function IndustryChart() {
  return (
    <div className="h-full w-full min-h-[300px] flex flex-col items-center justify-between">
      {/* The Doughnut Chart */}
      <div className="w-full h-[220px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius="70%"
              outerRadius="90%"
              paddingAngle={3} // Adds spacing between the slices
              dataKey="value"
              stroke="none" // Removes the default white border
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  className="hover:opacity-80 transition-opacity duration-200 outline-none"
                />
              ))}
            </Pie>

            {/* Custom Tooltip Styling for Dark Mode */}
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                borderColor: "#334155",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              itemStyle={{ color: "#f8fafc", fontWeight: 500 }}
              formatter={(value) => `${value}%`}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Text (Optional, but looks great in dashboards) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-white">100%</span>
          <span className="text-xs text-slate-400">Total</span>
        </div>
      </div>

      {/* Custom Legend (Built with standard HTML/Tailwind for better layout control) */}
      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-400 px-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center">
            <span
              className="w-2.5 h-2.5 rounded-full mr-2 shadow-sm"
              style={{ backgroundColor: item.color }}
            ></span>
            <span className="font-medium text-slate-300">{item.name}</span>
            <span className="ml-1 text-slate-500">({item.value}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}
