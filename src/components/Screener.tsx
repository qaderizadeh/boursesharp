"use client";

import { useState } from "react";
import {
  Filter,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Activity,
  DollarSign,
  Layers,
  ArrowRight,
  ChevronDown,
  Search,
  Zap,
} from "lucide-react";

type FilterCategory = "technical" | "fundamental" | "volume" | "volatility" | "sector";

const filterCategories: { key: FilterCategory; label: string; icon: typeof Filter; count: number }[] = [
  { key: "technical", label: "Technical", icon: TrendingUp, count: 12 },
  { key: "fundamental", label: "Fundamental", icon: DollarSign, count: 8 },
  { key: "volume", label: "Volume", icon: BarChart3, count: 5 },
  { key: "volatility", label: "Volatility", icon: Activity, count: 4 },
  { key: "sector", label: "Sector", icon: Layers, count: 11 },
];

const presets = [
  { name: "Top Gainers Today", count: 25, icon: "📈" },
  { name: "Volume Breakouts", count: 18, icon: "📊" },
  { name: "Oversold RSI", count: 12, icon: "📉" },
  { name: "52-Week Highs", count: 34, icon: "🏆" },
  { name: "High Dividend Yield", count: 45, icon: "💰" },
  { name: "AI Momentum", count: 22, icon: "🤖" },
];

const screenerResults = [
  { symbol: "NVDA", name: "NVIDIA Corp", price: "$892.40", change: "+4.2%", sector: "Technology", pe: "62.3", volume: "45.2M", score: 95 },
  { symbol: "SMCI", name: "Super Micro", price: "$785.20", change: "+6.8%", sector: "Technology", pe: "45.1", volume: "12.8M", score: 92 },
  { symbol: "AVGO", name: "Broadcom", price: "$1,245.60", change: "+2.1%", sector: "Technology", pe: "38.4", volume: "8.5M", score: 88 },
  { symbol: "META", name: "Meta Platforms", price: "$512.30", change: "+2.1%", sector: "Technology", pe: "28.7", volume: "18.2M", score: 85 },
  { symbol: "PLTR", name: "Palantir", price: "$24.80", change: "+5.4%", sector: "Technology", pe: "210.5", volume: "62.1M", score: 82 },
  { symbol: "ARM", name: "ARM Holdings", price: "$168.50", change: "+3.9%", sector: "Technology", pe: "95.2", volume: "15.4M", score: 80 },
];

export default function Screener() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("technical");
  const [searchQuery, setSearchQuery] = useState("");
  const filtered = screenerResults.filter(r =>
    searchQuery === "" ||
    r.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Advanced Screener</h2>
          <p className="text-xs text-slate-500 mt-0.5">Discover opportunities with powerful filtering</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
          Open Full Screener <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Filters Panel */}
        <div className="lg:col-span-1 space-y-4">
          {/* Category Tabs */}
          <div className="glass-card p-3 space-y-1">
            {filterCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-lg transition-all ${
                    activeCategory === cat.key
                      ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    <span>{cat.label}</span>
                  </div>
                  <span className="text-[10px] text-slate-600">{cat.count}</span>
                </button>
              );
            })}
          </div>

          {/* Preset Filters */}
          <div className="glass-card p-4">
            <h3 className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              Quick Presets
            </h3>
            <div className="space-y-2">
              {presets.map((preset) => (
                <button
                  key={preset.name}
                  className="flex items-center justify-between w-full px-3 py-2 bg-white/3 hover:bg-white/6 rounded-lg text-left transition-all group"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{preset.icon}</span>
                    <span className="text-xs text-slate-300 group-hover:text-cyan-400 transition-colors">{preset.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-600">{preset.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {/* Filter Bar */}
          <div className="glass-card p-3 mb-4 flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search by symbol or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm text-slate-200 placeholder-slate-600 outline-none flex-1"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 bg-white/5 hover:bg-white/8 rounded-lg border border-white/5 transition-all">
                RSI: 30-70
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 bg-white/5 hover:bg-white/8 rounded-lg border border-white/5 transition-all">
                Market Cap: $10B+
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="px-3 py-1.5 text-xs font-semibold text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-lg border border-cyan-500/20 transition-all">
                + Add Filter
              </button>
            </div>
          </div>

          {/* Results Table */}
          <div className="glass-card overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[100px_1fr_90px_80px_90px_70px_80px_60px] gap-3 px-5 py-3 bg-white/3 border-b border-white/5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              <span>Symbol</span>
              <span>Name</span>
              <span className="text-right">Price</span>
              <span className="text-right">Change</span>
              <span className="text-center">Sector</span>
              <span className="text-right">P/E</span>
              <span className="text-right">Volume</span>
              <span className="text-center">Score</span>
            </div>

            {/* Rows */}
            {filtered.map((result) => (
              <div
                key={result.symbol}
                className="grid grid-cols-[100px_1fr_90px_80px_90px_70px_80px_60px] gap-3 px-5 py-3 border-b border-white/3 hover:bg-white/3 transition-colors items-center"
              >
                <span className="text-xs font-bold font-mono text-cyan-400">{result.symbol}</span>
                <span className="text-xs text-slate-300 truncate">{result.name}</span>
                <span className="text-xs font-mono text-slate-200 text-right">{result.price}</span>
                <span className={`text-xs font-semibold text-right ${result.change.startsWith("+") ? "text-bull" : "text-bear"}`}>
                  {result.change}
                </span>
                <span className="text-[10px] text-slate-500 text-center bg-white/5 rounded px-2 py-0.5">{result.sector}</span>
                <span className="text-xs font-mono text-slate-400 text-right">{result.pe}</span>
                <span className="text-xs font-mono text-slate-400 text-right">{result.volume}</span>
                <div className="flex justify-center">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      result.score >= 90
                        ? "bg-bull/15 text-bull"
                        : result.score >= 80
                          ? "bg-cyan-500/15 text-cyan-400"
                          : "bg-white/10 text-slate-400"
                    }`}
                  >
                    {result.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
