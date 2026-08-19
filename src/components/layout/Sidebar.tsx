"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PieChart, LayoutGrid, Compass, Bookmark, TrendingUp, Zap } from "lucide-react"; // <-- Import Zap
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Sidebar() {
  const pathname = usePathname();

  // Added "Recommended" to the navigation array
  const navLinks = [
    { name: "Dashboard", href: "/", icon: LayoutGrid },
    { name: "Deal Explorer", href: "/explorer", icon: Compass },
    { name: "Recommended", href: "/recommendations", icon: Zap }, // <-- New Route
    { name: "My Investments", href: "/investments", icon: Bookmark },
  ];

  return (
    <aside className="w-64 bg-slate-800/70 backdrop-blur-md border-r border-slate-700/50 hidden md:flex flex-col transition-all duration-300">
      <div className="h-16 flex items-center px-6 border-b border-slate-700/50">
        <div className="flex items-center gap-2 text-xl font-bold text-white">
          <div className="w-8 h-8 rounded bg-indigo-500 flex items-center justify-center">
            <PieChart className="w-4 h-4 text-white" />
          </div>
          3D Bharat
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3 mt-4">Main Menu</div>
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group font-medium",
                isActive
                  ? "bg-indigo-500/10 text-indigo-400"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          );
        })}

        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3 mt-8">Corporate</div>
        <Link href="/analytics" className="flex items-center gap-3 px-3 py-2.5 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors group">
          <TrendingUp className="w-5 h-5" />
          <span className="font-medium">Analytics</span>
        </Link>
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3">
          <img src="https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff" alt="User" className="w-10 h-10 rounded-full" />
          <div>
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-slate-400">Investor Pro</p>
          </div>
        </div>
      </div>
    </aside>
  );
}