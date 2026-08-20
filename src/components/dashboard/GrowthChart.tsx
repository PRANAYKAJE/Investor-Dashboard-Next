"use client";

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useChartTheme } from '@/hooks/useChartTheme';

const data = [
  { name: 'Jan', value: 1.2 },
  { name: 'Feb', value: 1.25 },
  { name: 'Mar', value: 1.4 },
  { name: 'Apr', value: 1.35 },
  { name: 'May', value: 1.6 },
  { name: 'Jun', value: 1.8 },
  { name: 'Jul', value: 1.75 },
  { name: 'Aug', value: 1.9 },
  { name: 'Sep', value: 2.1 },
  { name: 'Oct', value: 2.0 },
  { name: 'Nov', value: 2.3 },
  { name: 'Dec', value: 2.4 },
];

export function GrowthChart() {
  const { tooltipStyle, tooltipLabelStyle, gridColor, axisTickColor } = useChartTheme();

  return (
    <div className="h-full w-full min-h-[250px] sm:min-h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart 
          data={data} 
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          
          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={false} 
            stroke={gridColor}
          />
          
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: axisTickColor, fontSize: 12 }}
            dy={10}
          />
          
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: axisTickColor, fontSize: 12 }} 
            tickFormatter={(val) => `$${val}M`} 
          />
          
          <Tooltip 
            contentStyle={tooltipStyle}
            itemStyle={{ color: '#818cf8' }}
            formatter={(val) => `$${val}M`}
            labelStyle={tooltipLabelStyle}
          />
          
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#6366f1" 
            strokeWidth={3} 
            fillOpacity={1} 
            fill="url(#colorValue)" 
            activeDot={{ r: 6, fill: '#6366f1', stroke: '#1e293b', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
