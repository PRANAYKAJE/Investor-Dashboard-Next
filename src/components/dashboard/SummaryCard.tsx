import { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: ReactNode;
  trend?: { value: number; label: string; isPositive: boolean };
  progress?: number;
}

export function SummaryCard({ title, value, subtitle, icon, trend, progress }: SummaryCardProps) {
  return (
    <div
      className="backdrop-blur-md p-5 rounded-xl border shadow-sm relative overflow-hidden group hover:border-indigo-500/50 transition-colors"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 opacity-60 group-hover:opacity-50 transition-opacity">
        {icon}
      </div>
      <p className="text-sm font-medium mb-1" style={{ color: "var(--muted)" }}>{title}</p>
      <h3 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>{value}</h3>
      
      {trend && (
        <div className={`flex items-center text-xs font-medium ${trend.isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
          {trend.isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
          {trend.value}% <span className="ml-1 font-normal" style={{ color: "var(--muted)" }}>{trend.label}</span>
        </div>
      )}
      
      {subtitle && <div className="text-xs" style={{ color: "var(--muted)" }}>{subtitle}</div>}
      
      {progress !== undefined && (
        <div className="w-full rounded-full h-1.5 mt-3" style={{ background: "var(--input-bg)" }}>
          <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
      )}
    </div>
  );
}
