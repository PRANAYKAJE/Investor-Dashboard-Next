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
  X,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useMobileNav } from "./MobileNavContext";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  const { close } = useMobileNav();
  const [lastMainRoute, setLastMainRoute] = useState("/explorer");

  useEffect(() => {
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

  const sidebarContent = (
    <>
      <div className="h-16 flex items-center px-6 border-b" style={{ borderColor: "var(--sidebar-border)" }}>
        <div className="flex items-center gap-3 cursor-pointer select-none">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl border shadow-md transition-all duration-200 hover:border-emerald-500/50 hover:shadow-emerald-500/10"
            style={{ background: "var(--input-bg)", borderColor: "var(--border)" }}>
            <svg
              className="w-5 h-5 text-emerald-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 18L9 11.25l4.306 4.307a.5.5 0 00.71 0l7.109-7.108M21 8.375V12.75m0-4.375h-4.375"
              />
            </svg>
            <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center">
              <span className="text-xl font-extrabold tracking-tight" style={{ color: "var(--foreground)" }}>
                Quantify
              </span>
              <span className="text-xl font-extrabold text-emerald-400">.</span>
            </div>
            <span className="text-[10px] font-semibold tracking-widest uppercase -mt-1" style={{ color: "var(--muted)" }}>
              Investor Portal
            </span>
          </div>
        </div>
        {mobile && (
          <button onClick={close} className="ml-auto p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <X className="w-5 h-5" style={{ color: "var(--foreground)" }} />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <div className="text-xs font-semibold uppercase tracking-wider mb-2 px-3 mt-4" style={{ color: "var(--muted)" }}>
          Main Menu
        </div>
        {navLinks.map((link) => {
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
              onClick={mobile ? close : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group font-medium",
                isActive
                  ? "bg-indigo-500/10 text-indigo-500 font-semibold border-l-2 border-indigo-500 rounded-r-lg rounded-l-none"
                  : "hover:bg-indigo-500/5",
              )}
              style={!isActive ? { color: "var(--muted)" } : undefined}
            >
              <Icon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          );
        })}

        <div className="text-xs font-semibold uppercase tracking-wider mb-2 px-3 mt-8" style={{ color: "var(--muted)" }}>
          Corporate
        </div>
        <Link
          href="/analytics"
          onClick={mobile ? close : undefined}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group font-medium",
            pathname.startsWith("/analytics")
              ? "bg-indigo-500/10 text-indigo-500 font-semibold border-l-2 border-indigo-500 rounded-r-lg rounded-l-none"
              : "hover:bg-indigo-500/5",
          )}
          style={!pathname.startsWith("/analytics") ? { color: "var(--muted)" } : undefined}
        >
          <TrendingUp className="w-5 h-5" />
          <span>Analytics</span>
        </Link>
      </nav>

      <div className="p-4 border-t" style={{ borderColor: "var(--sidebar-border)" }}>
        <div className="flex items-center gap-3">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr2ZzCbH_vi5AfIw_hvKMTUdjpI--ILQwIzBzvXk0i2dxVPprRN5DIEiw&s=10"
            alt="User"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>John Doe</p>
            <p className="text-xs" style={{ color: "var(--muted)" }}>Investor Pro</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <aside
      className={cn(
        "w-64 backdrop-blur-md border-r shadow-amber-50 flex-col transition-all duration-300",
        mobile
          ? "flex h-full"
          : "hidden md:flex"
      )}
      style={{ background: "var(--sidebar-bg)", borderColor: "var(--sidebar-border)" }}
    >
      {sidebarContent}
    </aside>
  );
}
