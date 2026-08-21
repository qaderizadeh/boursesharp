import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BourseSharp | AI-Powered Financial Intelligence Platform",
  description:
    "Real-time market data, AI analysis, news intelligence, economic events, and community insights for stocks, forex, crypto, commodities, and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen flex flex-col relative z-10">{children}</body>
    </html>
  );
}
