"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PieChart,
  LayoutGrid,
  Compass,
  Bookmark,
  TrendingUp,
  Zap,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Sidebar() {
  const pathname = usePathname();

  // Track the last visited main section to keep the correct sidebar item active
  const [lastMainRoute, setLastMainRoute] = useState("/explorer");

  useEffect(() => {
    // If the user is on a main navigation page, remember it in state
    if (["/explorer", "/recommendations", "/investments"].includes(pathname)) {
      setLastMainRoute(pathname);
    }
  }, [pathname]);

  const navLinks = [
    { name: "Dashboard", href: "/", icon: LayoutGrid },
    { name: "Deal Explorer", href: "/explorer", icon: Compass },
    { name: "Recommended", href: "/recommendations", icon: Zap },
    { name: "My Investments", href: "/investments", icon: Bookmark },
  ];

  return (
    <aside className="w-64 bg-slate-800/70 backdrop-blur-md border-r border-slate-600 shadow-amber-50 hidden md:flex flex-col transition-all duration-300">
      <div className="h-16 flex items-center  px-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3 cursor-pointer select-none">
          {/* Logo Mark Icon Container */}
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 shadow-md transition-all duration-200 hover:border-emerald-500/50 hover:shadow-emerald-500/10">
            <svg
              className="w-5 h-5 text-emerald-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Trend/Growth Line with Arrow */}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 18L9 11.25l4.306 4.307a.5.5 0 00.71 0l7.109-7.108M21 8.375V12.75m0-4.375h-4.375"
              />
            </svg>
            {/* Status/Live Node Indicator */}
            <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          {/* Brand Typography */}
          <div className="flex flex-col">
            <div className="flex items-center">
              <span className="text-xl font-extrabold tracking-tight text-white">
                Quantify
              </span>
              <span className="text-xl font-extrabold text-emerald-400">.</span>
            </div>
            <span className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase -mt-1">
              Investor Portal
            </span>
          </div>
        </div>
      </div>

      <nav className="flex-1 border-t border-slate-500 overflow-y-auto py-4 px-3 space-y-1">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3 mt-4">
          Main Menu
        </div>
        {navLinks.map((link) => {
          // LOGIC UPDATE: Exact match for home, OR exact match for href,
          // OR if we are on a deal details page AND the last main route matches this link.
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href ||
                (pathname.startsWith("/deals") && lastMainRoute === link.href);

          const Icon = link.icon;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group font-medium",
                isActive
                  ? "bg-slate-800 text-indigo-400 font-semibold border-l-2 border-indigo-500 rounded-r-lg rounded-l-none"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200",
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          );
        })}

        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3 mt-8">
          Corporate
        </div>
        <Link
          href="/analytics"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group font-medium",
            pathname.startsWith("/analytics")
              ?"bg-slate-800 text-indigo-400 font-semibold border-l-2 border-indigo-700 rounded-r-lg rounded-l-none"
              : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
          )}
        >
          <TrendingUp className="w-5 h-5" />
          <span>Analytics</span>
        </Link>
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr2ZzCbH_vi5AfIw_hvKMTUdjpI--ILQwIzBzvXk0i2dxVPprRN5DIEiw&s=10"
            alt="User"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-slate-400">Investor Pro</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
