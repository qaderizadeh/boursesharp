"use client";

import { useState, useEffect } from "react";
import { MarketProvider } from "./MarketContext";
import SearchModal from "./SearchModal";
import Navbar from "./Navbar";
import TickerStrip from "./TickerStrip";
import HeroSection from "./HeroSection";
import MarketDashboard from "./MarketDashboard";
import ChartArea from "./ChartArea";
import AIAnalysisPanel from "./AIAnalysisPanel";
import NewsCenter from "./NewsCenter";
import EconomicCalendar from "./EconomicCalendar";
import MarketHeatmap from "./MarketHeatmap";
import SentimentCenter from "./SentimentCenter";
import Screener from "./Screener";
import EducationCenter from "./EducationCenter";
import CommunitySection from "./CommunitySection";
import FutureFeatures from "./FutureFeatures";
import Footer from "./Footer";

function Divider() {
  return <div className="section-divider max-w-[1600px] mx-auto" />;
}

function LiveClock() {
  const [time, setTime] = useState("");
  const [marketStatus, setMarketStatus] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      const h = now.getUTCHours();
      const m = now.getUTCMinutes();
      const utcMinutes = h * 60 + m;
      // US Market: 9:30-16:00 ET = 13:30-20:00 UTC
      if (utcMinutes >= 810 && utcMinutes < 1200) {
        setMarketStatus("US Market Open");
      } else if (utcMinutes >= 480 && utcMinutes < 810) {
        setMarketStatus("Pre-Market");
      } else if (utcMinutes >= 1200 && utcMinutes < 1320) {
        setMarketStatus("After Hours");
      } else {
        setMarketStatus("Market Closed");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-3 px-4 lg:px-6 py-1 max-w-[1600px] mx-auto w-full">
      <span className="text-[10px] font-mono text-slate-500">{time} UTC</span>
      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
        marketStatus === "US Market Open"
          ? "bg-bull/10 text-bull border border-bull/20"
          : marketStatus === "Pre-Market" || marketStatus === "After Hours"
            ? "bg-amber-500/10 text-amber-400 border border-amber-400/20"
            : "bg-white/5 text-slate-500 border border-white/10"
      }`}>
        {marketStatus === "US Market Open" && <span className="inline-block w-1.5 h-1.5 bg-bull rounded-full mr-1 animate-pulse" />}
        {marketStatus}
      </span>
    </div>
  );
}

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <MarketProvider>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      <div className="flex flex-col min-h-screen animate-[fadeIn_0.5s_ease-out]">
        <Navbar onSearchOpen={() => setSearchOpen(true)} />
        <TickerStrip />
        <LiveClock />

        <main className="flex-1">
          <div id="scroll-hero" className="animate-[fadeSlideUp_0.6s_ease-out_0.1s_both]">
            <HeroSection />
          </div>

          <Divider />

          <div id="scroll-market" className="animate-[fadeSlideUp_0.6s_ease-out_0.2s_both]">
            <MarketDashboard />
          </div>

          <Divider />

          <div id="scroll-chart" className="animate-[fadeSlideUp_0.6s_ease-out_0.3s_both]">
            <ChartArea />
          </div>

          <Divider />

          <div id="scroll-analysis" className="animate-[fadeSlideUp_0.6s_ease-out_0.4s_both]">
            <AIAnalysisPanel />
          </div>

          <Divider />

          <div id="scroll-news" className="animate-[fadeSlideUp_0.6s_ease-out_0.5s_both]">
            <NewsCenter />
          </div>

          <Divider />

          <div id="scroll-calendar" className="animate-[fadeSlideUp_0.6s_ease-out_0.6s_both]">
            <EconomicCalendar />
          </div>

          <Divider />

          <div id="scroll-heatmap" className="animate-[fadeSlideUp_0.6s_ease-out_0.7s_both]">
            <MarketHeatmap />
          </div>

          <Divider />

          <div id="scroll-sentiment" className="animate-[fadeSlideUp_0.6s_ease-out_0.8s_both]">
            <SentimentCenter />
          </div>

          <Divider />

          <div id="scroll-screener" className="animate-[fadeSlideUp_0.6s_ease-out_0.9s_both]">
            <Screener />
          </div>

          <Divider />

          <div id="scroll-education" className="animate-[fadeSlideUp_0.6s_ease-out_1.0s_both]">
            <EducationCenter />
          </div>

          <Divider />

          <div id="scroll-community" className="animate-[fadeSlideUp_0.6s_ease-out_1.1s_both]">
            <CommunitySection />
          </div>

          <Divider />

          <div className="animate-[fadeSlideUp_0.6s_ease-out_1.2s_both]">
            <FutureFeatures />
          </div>
        </main>

        <div className="animate-[fadeIn_0.6s_ease-out_1.3s_both]">
          <Footer />
        </div>
      </div>
    </MarketProvider>
  );
}
