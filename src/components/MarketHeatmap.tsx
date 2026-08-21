"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

type HeatmapCategory = "stocks" | "crypto" | "forex" | "commodities" | "sectors";

interface HeatmapItem {
  symbol: string;
  name: string;
  change: number;
  marketCap?: string;
}

const heatmapData: Record<HeatmapCategory, HeatmapItem[]> = {
  sectors: [
    { symbol: "XLK", name: "Technology", change: 1.2 },
    { symbol: "XLF", name: "Financials", change: -1.5 },
    { symbol: "XLV", name: "Healthcare", change: -0.8 },
    { symbol: "XLY", name: "Consumer Disc.", change: 0.6 },
    { symbol: "XLC", name: "Communication", change: 2.1 },
    { symbol: "XLI", name: "Industrials", change: -0.3 },
    { symbol: "XLP", name: "Consumer Staples", change: 0.2 },
    { symbol: "XLE", name: "Energy", change: -2.1 },
    { symbol: "XLU", name: "Utilities", change: 0.4 },
    { symbol: "XLRE", name: "Real Estate", change: -0.9 },
    { symbol: "XLB", name: "Materials", change: -0.5 },
  ],
  stocks: [
    { symbol: "NVDA", name: "NVIDIA", change: 4.2, marketCap: "$1.8T" },
    { symbol: "AAPL", name: "Apple", change: 1.1, marketCap: "$3.0T" },
    { symbol: "MSFT", name: "Microsoft", change: 0.8, marketCap: "$2.8T" },
    { symbol: "GOOG", name: "Alphabet", change: -0.5, marketCap: "$1.7T" },
    { symbol: "AMZN", name: "Amazon", change: 1.4, marketCap: "$1.5T" },
    { symbol: "META", name: "Meta", change: 2.1, marketCap: "$1.2T" },
    { symbol: "TSLA", name: "Tesla", change: -3.2, marketCap: "$800B" },
    { symbol: "BRK.B", name: "Berkshire", change: 0.3, marketCap: "$900B" },
    { symbol: "JPM", name: "JPMorgan", change: -1.8, marketCap: "$520B" },
    { symbol: "V", name: "Visa", change: 0.6, marketCap: "$550B" },
    { symbol: "JNJ", name: "J&J", change: -0.9, marketCap: "$380B" },
    { symbol: "UNH", name: "UnitedHealth", change: -2.1, marketCap: "$450B" },
    { symbol: "XOM", name: "ExxonMobil", change: -1.5, marketCap: "$420B" },
    { symbol: "WMT", name: "Walmart", change: 0.4, marketCap: "$430B" },
    { symbol: "MA", name: "Mastercard", change: 0.9, marketCap: "$400B" },
    { symbol: "PG", name: "P&G", change: 0.2, marketCap: "$360B" },
  ],
  crypto: [
    { symbol: "BTC", name: "Bitcoin", change: 1.88 },
    { symbol: "ETH", name: "Ethereum", change: 1.28 },
    { symbol: "BNB", name: "BNB", change: 2.4 },
    { symbol: "SOL", name: "Solana", change: 4.5 },
    { symbol: "XRP", name: "XRP", change: -0.8 },
    { symbol: "ADA", name: "Cardano", change: -1.2 },
    { symbol: "DOGE", name: "Dogecoin", change: 3.1 },
    { symbol: "AVAX", name: "Avalanche", change: 5.2 },
    { symbol: "DOT", name: "Polkadot", change: -0.5 },
    { symbol: "LINK", name: "Chainlink", change: 2.8 },
  ],
  forex: [
    { symbol: "EUR/USD", name: "Euro/Dollar", change: -0.29 },
    { symbol: "GBP/USD", name: "Pound/Dollar", change: -0.15 },
    { symbol: "USD/JPY", name: "Dollar/Yen", change: 0.42 },
    { symbol: "AUD/USD", name: "Aussie/Dollar", change: -0.55 },
    { symbol: "USD/CAD", name: "Dollar/Loonie", change: 0.31 },
    { symbol: "NZD/USD", name: "Kiwi/Dollar", change: -0.38 },
    { symbol: "USD/CHF", name: "Dollar/Franc", change: 0.22 },
    { symbol: "EUR/GBP", name: "Euro/Pound", change: -0.12 },
  ],
  commodities: [
    { symbol: "XAU", name: "Gold", change: 0.77 },
    { symbol: "XAG", name: "Silver", change: 1.14 },
    { symbol: "WTI", name: "Crude Oil", change: -1.82 },
    { symbol: "BRENT", name: "Brent Oil", change: -1.65 },
    { symbol: "NATGAS", name: "Natural Gas", change: 2.3 },
    { symbol: "COPPER", name: "Copper", change: -0.9 },
    { symbol: "PLAT", name: "Platinum", change: 0.4 },
    { symbol: "PALL", name: "Palladium", change: -1.1 },
  ],
};

function getHeatColor(change: number): string {
  if (change > 3) return "bg-bull/30";
  if (change > 2) return "bg-bull/25";
  if (change > 1) return "bg-bull/20";
  if (change > 0.3) return "bg-bull/15";
  if (change > 0) return "bg-bull/10";
  if (change === 0) return "bg-white/5";
  if (change > -0.3) return "bg-bear/10";
  if (change > -1) return "bg-bear/15";
  if (change > -2) return "bg-bear/20";
  if (change > -3) return "bg-bear/25";
  return "bg-bear/30";
}

function getSizeClass(idx: number, total: number): string {
  if (idx < 2) return "col-span-2 row-span-2 min-h-[120px]";
  if (idx < 5) return "col-span-1 row-span-2 min-h-[100px]";
  return "min-h-[80px]";
}

export default function MarketHeatmap() {
  const [activeTab, setActiveTab] = useState<HeatmapCategory>("stocks");
  const data = heatmapData[activeTab];

  const tabs: { key: HeatmapCategory; label: string }[] = [
    { key: "stocks", label: "Stocks" },
    { key: "sectors", label: "Sectors" },
    { key: "crypto", label: "Crypto" },
    { key: "forex", label: "Forex" },
    { key: "commodities", label: "Commodities" },
  ];

  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Market Heatmap</h2>
          <p className="text-xs text-slate-500 mt-0.5">Visual performance overview across asset classes</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
          Full Heatmap <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === tab.key
                ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20"
                : "text-slate-500 hover:text-slate-300 hover:bg-white/5 border border-transparent"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Heatmap Grid */}
      <div className="glass-card p-4">
        {activeTab === "sectors" && (
          <div className="mb-4 p-4 bg-white/3 rounded-xl border border-white/5">
            <h3 className="text-xs font-semibold text-slate-400 mb-3">📊 S&P 500 Sector Performance</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {[
                { name: "Technology", change: 1.2, weight: "29.2%" },
                { name: "Healthcare", change: -0.8, weight: "12.6%" },
                { name: "Financials", change: -1.5, weight: "13.1%" },
                { name: "Consumer Disc.", change: 0.6, weight: "10.3%" },
                { name: "Communication", change: 2.1, weight: "8.9%" },
                { name: "Industrials", change: -0.3, weight: "8.4%" },
                { name: "Consumer Staples", change: 0.2, weight: "6.1%" },
                { name: "Energy", change: -2.1, weight: "3.8%" },
                { name: "Utilities", change: 0.4, weight: "2.5%" },
                { name: "Real Estate", change: -0.9, weight: "2.4%" },
                { name: "Materials", change: -0.5, weight: "2.7%" },
              ].map((sector) => (
                <div key={sector.name} className={`p-3 rounded-lg border border-white/5 ${sector.change >= 0 ? "bg-bull/8" : "bg-bear/8"}`}>
                  <div className="text-[10px] text-slate-400 mb-1">{sector.name}</div>
                  <div className={`text-sm font-bold font-mono ${sector.change >= 0 ? "text-bull" : "text-bear"}`}>
                    {sector.change >= 0 ? "+" : ""}{sector.change}%
                  </div>
                  <div className="text-[9px] text-slate-600 mt-0.5">Weight: {sector.weight}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="grid grid-cols-4 gap-2 auto-rows-fr">
          {data.map((item, idx) => (
            <div
              key={item.symbol}
              className={`heatmap-cell ${getHeatColor(item.change)} rounded-lg p-3 flex flex-col justify-between border border-white/3 ${getSizeClass(idx, data.length)}`}
            >
              <div>
                <div className="text-[10px] font-bold text-white/70 font-mono">{item.symbol}</div>
                <div className="text-[9px] text-white/40 mt-0.5 truncate">{item.name}</div>
              </div>
              <div className="flex items-end justify-between">
                <span className={`text-sm font-bold font-mono ${item.change >= 0 ? "text-bull" : "text-bear"}`}>
                  {item.change >= 0 ? "+" : ""}{item.change}%
                </span>
                {item.marketCap && (
                  <span className="text-[9px] text-white/30">{item.marketCap}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
