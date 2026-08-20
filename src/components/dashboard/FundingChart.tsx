"use client";

import { 
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { useChartTheme } from '@/hooks/useChartTheme';

const data = [
  { week: 'W1', raised: 0.5, target: 5.0 },
  { week: 'W2', raised: 1.2, target: 5.0 },
  { week: 'W3', raised: 1.8, target: 5.0 },
  { week: 'W4', raised: 2.5, target: 5.0 },
  { week: 'W5', raised: 3.1, target: 5.0 },
  { week: 'W6', raised: 4.2, target: 5.0 },
];

export function FundingChart() {
  const { tooltipStyle, gridColor, axisTickColor } = useChartTheme();

  return (
    <div className="h-64 sm:h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRaised" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 12 }} tickFormatter={(val) => `$${val}M`} />
          <Tooltip 
            contentStyle={tooltipStyle}
          />
          <Area type="monotone" dataKey="raised" name="Capital Raised" fill="url(#colorRaised)" stroke="#10b981" strokeWidth={3} />
          <Line type="stepAfter" dataKey="target" name="Target Goal" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
