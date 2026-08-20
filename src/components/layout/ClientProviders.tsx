"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { ReduxProvider } from "@/store/Provider";
import { MobileNavProvider, useMobileNav } from "@/components/layout/MobileNavContext";

function AppShell({ children }: { children: ReactNode }) {
  const { isOpen, close } = useMobileNav();

  return (
    <>
      <Sidebar />
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={close}
        />
      )}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 md:hidden transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar mobile />
      </div>
      <main className="flex-1 flex flex-col h-full relative min-w-0">
        <Header />
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 scroll-smooth">
          {children}
        </div>
      </main>
    </>
  );
}

export function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ReduxProvider>
        <MobileNavProvider>
          <AppShell>{children}</AppShell>
        </MobileNavProvider>
      </ReduxProvider>
    </ThemeProvider>
  );
}
