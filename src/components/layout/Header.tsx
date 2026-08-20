"use client";

import { Bell, Settings, Menu, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useMobileNav } from "./MobileNavContext";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { open } = useMobileNav();

  return (
    <header
      className="h-16 backdrop-blur-md border-b-2 border-slate-900 flex items-center justify-between px-4 sm:px-6 z-10 sticky top-0"
      style={{ background: "var(--header-bg)", borderColor: "var(--header-border)" }}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={open}
          className="md:hidden p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          style={{ color: "var(--foreground)" }}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={toggleTheme}
          className="relative p-2 rounded-lg transition-colors"
          style={{ color: "var(--muted)" }}
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5 hover:text-amber-400 transition-colors" />
          ) : (
            <Moon className="w-5 h-5 hover:text-indigo-400 transition-colors" />
          )}
        </button>
        <button
          className="relative p-2 rounded-lg transition-colors"
          style={{ color: "var(--muted)" }}
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2" style={{ borderColor: "var(--header-bg)" }}></span>
        </button>
        <button
          className="p-2 rounded-lg transition-colors"
          style={{ color: "var(--muted)" }}
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
