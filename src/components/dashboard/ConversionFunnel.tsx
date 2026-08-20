"use client";

import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { useChartTheme } from '@/hooks/useChartTheme';

const data = [
  { stage: 'Profile Views', count: 1250, color: '#334155' },
  { stage: 'Data Room Access', count: 480, color: '#6366f1' },
  { stage: 'Meetings Booked', count: 145, color: '#a855f7' },
  { stage: 'Term Sheets', count: 12, color: '#10b981' },
];

export function ConversionFunnel() {
  const { tooltipStyle, axisTickColor } = useChartTheme();

  return (
    <div className="h-64 sm:h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          layout="vertical" 
          margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
        >
          <XAxis type="number" hide />
          <YAxis 
            dataKey="stage" 
            type="category" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: axisTickColor, fontSize: 12, fontWeight: 500 }} 
            width={130}
          />
          <Tooltip 
            contentStyle={tooltipStyle}
            itemStyle={{ color: tooltipStyle.color, fontWeight: 'bold' }}
            formatter={(value: any) => [value, 'Investors']}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={40}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
