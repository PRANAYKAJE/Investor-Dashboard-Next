"use client";
    
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useChartTheme } from '@/hooks/useChartTheme';

const data = [
  { year: 'Year 1', conservative: 5, expected: 8, optimistic: 12 },
  { year: 'Year 2', conservative: 8, expected: 15, optimistic: 22 },
  { year: 'Year 3', conservative: 12, expected: 24, optimistic: 38 },
  { year: 'Year 4', conservative: 15, expected: 32, optimistic: 55 },
  { year: 'Year 5', conservative: 18, expected: 45, optimistic: 80 },
];

export function ProjectionChart() {
  const { tooltipStyle, tooltipLabelStyle, gridColor, axisTickColor, cursorFill } = useChartTheme();

  return (
    <div className="h-64 sm:h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 12 }} tickFormatter={(val) => `${val}%`} />
          <Tooltip 
            cursor={{ fill: cursorFill, opacity: 0.4 }}
            contentStyle={tooltipStyle}
            itemStyle={{ color: tooltipStyle.color }}
            formatter={(value) => [`${value}%`, 'ROI']}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Bar dataKey="conservative" name="Conservative" fill="#64748b" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expected" name="Expected" fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="optimistic" name="Optimistic" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
