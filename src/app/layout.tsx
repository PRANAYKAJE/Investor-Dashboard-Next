import "@/app/globals.css";
import { ClientProviders } from "@/components/layout/ClientProviders";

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
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased flex h-screen overflow-hidden" style={{ background: "var(--background)", color: "var(--foreground)" }}>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
