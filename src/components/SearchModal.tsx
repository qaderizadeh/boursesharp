"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search,
  X,
  TrendingUp,
  Brain,
  Newspaper,
  Calendar,
  Filter,
  Users,
  BookOpen,
  ArrowRight,
} from "lucide-react";

interface SearchResult {
  id: string;
  category: string;
  icon: typeof TrendingUp;
  title: string;
  subtitle: string;
  action: string;
}

const searchableContent: SearchResult[] = [
  { id: "s1", category: "Market", icon: TrendingUp, title: "S&P 500 (SPX)", subtitle: "5,432.10 — -0.23%", action: "scroll-market" },
  { id: "s2", category: "Market", icon: TrendingUp, title: "Bitcoin (BTC)", subtitle: "$67,432.50 — +1.88%", action: "scroll-market" },
  { id: "s3", category: "Market", icon: TrendingUp, title: "Gold (XAU)", subtitle: "$2,412.80 — +0.77%", action: "scroll-market" },
  { id: "s4", category: "Market", icon: TrendingUp, title: "Ethereum (ETH)", subtitle: "$3,567.80 — +1.28%", action: "scroll-market" },
  { id: "s5", category: "Market", icon: TrendingUp, title: "EUR/USD", subtitle: "1.0842 — -0.29%", action: "scroll-market" },
  { id: "n1", category: "News", icon: Newspaper, title: "Fed Chair Powell Signals Higher-for-Longer Rate Path", subtitle: "Breaking — High Impact", action: "scroll-news" },
  { id: "n2", category: "News", icon: Newspaper, title: "NVIDIA Beats Q3 Estimates", subtitle: "Market — High Impact", action: "scroll-news" },
  { id: "n3", category: "News", icon: Newspaper, title: "US CPI Expected to Show Core Inflation Stickier", subtitle: "Economic — High Impact", action: "scroll-news" },
  { id: "a1", category: "AI Analysis", icon: Brain, title: "S&P 500 Trend Analysis", subtitle: "Sideways-Bearish — RSI 42", action: "scroll-analysis" },
  { id: "a2", category: "AI Analysis", icon: Brain, title: "Key Support Levels: 5,380 / 5,320", subtitle: "Resistance: 5,470 / 5,520", action: "scroll-analysis" },
  { id: "c1", category: "Calendar", icon: Calendar, title: "CPI (YoY) — 08:30", subtitle: "High Impact — Forecast: 3.3%", action: "scroll-calendar" },
  { id: "c2", category: "Calendar", icon: Calendar, title: "FOMC Meeting Minutes — 14:00", subtitle: "High Impact", action: "scroll-calendar" },
  { id: "c3", category: "Calendar", icon: Calendar, title: "ISM Manufacturing PMI — 02:00", subtitle: "High Impact — Forecast: 51.0", action: "scroll-calendar" },
  { id: "e1", category: "Education", icon: BookOpen, title: "Technical Analysis Mastery", subtitle: "24 lessons — Intermediate", action: "scroll-education" },
  { id: "e2", category: "Education", icon: BookOpen, title: "Trading Psychology", subtitle: "16 lessons — Advanced", action: "scroll-education" },
  { id: "cr1", category: "Community", icon: Users, title: "Sarah Chen @sarahtrades", subtitle: "72% Win Rate — #1 Analyst", action: "scroll-community" },
  { id: "sc1", category: "Screener", icon: Filter, title: "Top Gainers Today", subtitle: "25 results — Quick Preset", action: "scroll-screener" },
];

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.length > 0
    ? searchableContent.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : searchableContent.slice(0, 8);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-xl glass-strong rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
          <Search className="w-5 h-5 text-slate-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search markets, news, analysis, events..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-600 outline-none"
          />
          <button onClick={onClose} className="p-1 text-slate-500 hover:text-slate-300 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[350px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-600">
              No results found for &quot;{query}&quot;
            </div>
          ) : (
            <div className="space-y-0.5">
              {filtered.map((result) => {
                const Icon = result.icon;
                return (
                  <button
                    key={result.id}
                    onClick={() => {
                      const el = document.getElementById(result.action);
                      el?.scrollIntoView({ behavior: "smooth", block: "start" });
                      onClose();
                    }}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all text-left group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-slate-200 truncate group-hover:text-cyan-400 transition-colors">
                        {result.title}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{result.subtitle}</div>
                    </div>
                    <span className="text-[9px] font-semibold text-slate-600 bg-white/5 px-2 py-0.5 rounded shrink-0">
                      {result.category}
                    </span>
                    <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-cyan-400 transition-colors shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-white/5 text-[10px] text-slate-600">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>esc Close</span>
          </div>
          <span>BourseSharp Search</span>
        </div>
      </div>
    </div>
  );
}
