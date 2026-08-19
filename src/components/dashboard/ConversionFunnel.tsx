"use client";

import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';

const data = [
  { stage: 'Profile Views', count: 1250, color: '#334155' },    // Slate 700
  { stage: 'Data Room Access', count: 480, color: '#6366f1' },  // Indigo 500
  { stage: 'Meetings Booked', count: 145, color: '#a855f7' },   // Purple 500
  { stage: 'Term Sheets', count: 12, color: '#10b981' },        // Emerald 500
];

export function ConversionFunnel() {
  return (
    <div className="h-80 w-full">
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
            tick={{ fill: '#f8fafc', fontSize: 12, fontWeight: 500 }} 
            width={130}
          />
          <Tooltip 
            cursor={{ fill: '#1e293b', opacity: 0.8 }}
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
            itemStyle={{ color: '#fff', fontWeight: 'bold' }}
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