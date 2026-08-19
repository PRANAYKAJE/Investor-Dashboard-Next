import "@/app/globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { ReduxProvider } from "@/store/Provider"; // <-- MUST IMPORT

export const metadata = {
  title: "3D Bharat - Investor Dashboard",
  description: "Next-gen investment platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased flex h-screen overflow-hidden bg-slate-900 text-slate-50">
        <ReduxProvider>
          {" "}
          {/* <-- WRAP APP HERE */}
          <Sidebar />
          <main className="flex-1 flex flex-col h-full relative">
            <Header />
            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
              {children}
            </div>
          </main>
        </ReduxProvider>
      </body>
    </html>
  );
}
