"use client";

import { useState } from "react";
import {
  Newspaper,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  Flame,
  Globe,
  Landmark,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

interface NewsItem {
  id: number;
  category: string;
  badge: string;
  title: string;
  time: string;
  impact: "high" | "medium" | "low";
  sentiment: "bullish" | "bearish" | "neutral";
  affectedAssets: string[];
  summary: string;
  icon: typeof Newspaper;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    category: "Breaking",
    badge: "bg-red-500/15 text-red-400 border-red-500/20",
    title: "Fed Chair Powell Signals Higher-for-Longer Rate Path",
    time: "12 min ago",
    impact: "high",
    sentiment: "bearish",
    affectedAssets: ["SPX", "DJI", "EURUSD", "Gold"],
    summary: "Fed Chair Jerome Powell indicated rates will remain elevated for longer than previously expected, citing persistent inflation above the 2% target.",
    icon: Flame,
  },
  {
    id: 2,
    category: "Market",
    badge: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    title: "NVIDIA Beats Q3 Estimates, Data Center Revenue Surges 109%",
    time: "45 min ago",
    impact: "high",
    sentiment: "bullish",
    affectedAssets: ["NDX", "NVDA", "BTC"],
    summary: "NVIDIA reported record quarterly revenue of $18.12B, beating analyst estimates by $1.7B. Data center segment continues explosive growth driven by AI demand.",
    icon: TrendingUp,
  },
  {
    id: 3,
    category: "Economic",
    badge: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    title: "US CPI Expected to Show Core Inflation Stickier at 3.8% YoY",
    time: "2 hours ago",
    impact: "high",
    sentiment: "neutral",
    affectedAssets: ["DXY", "US10Y", "SPX", "Gold"],
    summary: "Economists expect core CPI to remain elevated, potentially reinforcing the Fed's hawkish stance and delaying rate cuts to late 2024.",
    icon: Landmark,
  },
  {
    id: 4,
    category: "Geopolitical",
    badge: "bg-purple-500/15 text-purple-400 border-purple-500/20",
    title: "Middle East Tensions Escalate, Oil Supply Concerns Mount",
    time: "3 hours ago",
    impact: "medium",
    sentiment: "bearish",
    affectedAssets: ["WTI", "Gold", "SPX"],
    summary: "Rising tensions in the Strait of Hormuz raise concerns about potential supply disruptions, supporting crude oil prices near recent highs.",
    icon: ShieldAlert,
  },
  {
    id: 5,
    category: "Crypto",
    badge: "bg-orange-500/15 text-orange-400 border-orange-500/20",
    title: "Bitcoin ETF Inflows Hit Record $1.2B in Single Day",
    time: "4 hours ago",
    impact: "medium",
    sentiment: "bullish",
    affectedAssets: ["BTC", "ETH"],
    summary: "Institutional demand for Bitcoin exposure accelerates as spot ETF products attract record daily inflows, pushing BTC above $67,000.",
    icon: TrendingUp,
  },
  {
    id: 6,
    category: "Central Bank",
    badge: "bg-cyan-500/15 text-cyan-400 border-cyan-500/20",
    title: "ECB Holds Rates Steady, Signals Possible June Cut",
    time: "5 hours ago",
    impact: "medium",
    sentiment: "bullish",
    affectedAssets: ["EURUSD", "EU50"],
    summary: "European Central Bank kept rates unchanged but indicated openness to cutting in June if data continues to show disinflation progress.",
    icon: Globe,
  },
];

const impactColors = {
  high: "bg-bear/10 text-bear border-bear/20",
  medium: "bg-amber-500/10 text-amber-400 border-amber-400/20",
  low: "bg-white/5 text-slate-500 border-white/10",
};

const sentimentIcons = {
  bullish: TrendingUp,
  bearish: TrendingDown,
  neutral: Minus,
};

const sentimentColors = {
  bullish: "text-bull",
  bearish: "text-bear",
  neutral: "text-neutral",
};

export default function NewsCenter() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Breaking", "Market", "Economic", "Geopolitical", "Crypto", "Central Bank"];
  const filtered = activeCategory === "All" ? newsItems : newsItems.filter(n => n.category === activeCategory);

  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">News Intelligence Center</h2>
          <p className="text-xs text-slate-500 mt-0.5">AI-curated news with impact analysis</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
          View All News <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
              activeCategory === cat
                ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20"
                : "text-slate-500 hover:text-slate-300 hover:bg-white/5 border border-transparent"
            }`}
          >
            {cat} ({cat === "All" ? newsItems.length : newsItems.filter(n => n.category === cat).length})
          </button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((item) => {
          const SentIcon = sentimentIcons[item.sentiment];
          const CategoryIcon = item.icon;
          return (
            <div key={item.id} className="glass-card p-5 group cursor-pointer">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${item.badge}`}>
                    {item.category.toUpperCase()}
                  </span>
                  <div className={`flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded border ${impactColors[item.impact]}`}>
                    <span>{item.impact.toUpperCase()} IMPACT</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 shrink-0">
                  <Clock className="w-3 h-3" />
                  <span>{item.time}</span>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors leading-snug">
                <CategoryIcon className="w-3.5 h-3.5 inline mr-1.5 text-slate-500" />
                {item.title}
              </h3>

              <p className="text-[12px] text-slate-400 leading-relaxed mb-3 line-clamp-2">
                {item.summary}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] text-slate-500">Assets:</span>
                  {item.affectedAssets.map((a) => (
                    <span key={a} className="text-[10px] font-mono text-cyan-400/70 bg-cyan-400/5 px-1.5 py-0.5 rounded">
                      {a}
                    </span>
                  ))}
                </div>
                <SentIcon className={`w-3.5 h-3.5 ${sentimentColors[item.sentiment]}`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
