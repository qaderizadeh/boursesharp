"use client";

import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react";
import { useMarket } from "./MarketContext";

interface MarketItem {
  symbol: string;
  name: string;
  price: string;
  change: number;
  changePercent: number;
  sparklineData: number[];
}

interface ApiQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

const markets: MarketItem[] = [
  { symbol: "SPX", name: "S&P 500", price: "5,432.10", change: -12.45, changePercent: -0.23, sparklineData: [40, 38, 42, 35, 30, 33, 28, 32, 30, 25, 28, 22] },
  { symbol: "NDX", name: "Nasdaq 100", price: "19,234.50", change: 45.20, changePercent: 0.24, sparklineData: [20, 25, 22, 28, 35, 30, 38, 42, 40, 45, 48, 50] },
  { symbol: "DJI", name: "Dow Jones", price: "39,876.30", change: -156.80, changePercent: -0.39, sparklineData: [50, 48, 45, 47, 42, 40, 38, 35, 37, 33, 30, 28] },
  { symbol: "XAU", name: "Gold", price: "2,412.80", change: 18.50, changePercent: 0.77, sparklineData: [15, 20, 18, 25, 28, 30, 35, 32, 38, 42, 45, 48] },
  { symbol: "XAG", name: "Silver", price: "28.45", change: 0.32, changePercent: 1.14, sparklineData: [30, 28, 32, 25, 30, 35, 33, 38, 40, 35, 42, 45] },
  { symbol: "WTI", name: "Crude Oil", price: "78.23", change: -1.45, changePercent: -1.82, sparklineData: [50, 48, 45, 42, 40, 38, 35, 33, 30, 28, 25, 22] },
  { symbol: "BTC", name: "Bitcoin", price: "67,432.50", change: 1245.00, changePercent: 1.88, sparklineData: [10, 15, 20, 18, 25, 30, 28, 35, 40, 38, 45, 50] },
  { symbol: "ETH", name: "Ethereum", price: "3,567.80", change: 45.20, changePercent: 1.28, sparklineData: [20, 22, 18, 25, 30, 28, 35, 32, 38, 42, 40, 45] },
  { symbol: "EURUSD", name: "EUR/USD", price: "1.0842", change: -0.0032, changePercent: -0.29, sparklineData: [45, 42, 40, 38, 35, 38, 33, 30, 28, 25, 22, 20] },
  { symbol: "DXY", name: "USD Index", price: "104.85", change: 0.42, changePercent: 0.40, sparklineData: [20, 25, 28, 30, 35, 33, 38, 42, 45, 48, 50, 52] },
  { symbol: "USDT", name: "Tether", price: "1.0001", change: 0.0001, changePercent: 0.01, sparklineData: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50] },
  { symbol: "US10Y", name: "10Y Yield", price: "4.35%", change: 0.05, changePercent: 1.16, sparklineData: [20, 25, 28, 30, 28, 35, 38, 35, 40, 42, 45, 48] },
];

function MiniSparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 32;
  const padding = 2;

  const points = data
    .map((val, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((val - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;
  const color = positive ? "#00dc82" : "#ff4757";
  const colorFill = positive ? "rgba(0,220,130,0.1)" : "rgba(255,71,87,0.1)";

  return (
    <svg width={width} height={height} className="shrink-0">
      <defs>
        <linearGradient id={`grad-${positive}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={colorFill} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function MarketDashboard() {
  const { setSelectedAsset, selectedAsset } = useMarket();
  const [liveMarkets, setLiveMarkets] = useState(markets);
  const [dataSource, setDataSource] = useState<"live" | "mock">("mock");

  // Fetch real data on mount and every 30s
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch("/api/market");
        const data = await res.json();
        if (data.quotes?.length > 0) {
          const apiMap = new Map<string, ApiQuote>();
          data.quotes.forEach((q: ApiQuote) => apiMap.set(q.symbol, q));

          setLiveMarkets(prev => prev.map(m => {
            const apiData = apiMap.get(m.symbol);
            if (apiData && apiData.price > 0) {
              return {
                ...m,
                name: apiData.name || m.name,
                change: parseFloat(apiData.change.toFixed(2)),
                changePercent: parseFloat(apiData.changePercent.toFixed(2)),
              };
            }
            return m;
          }));
          setDataSource("live");
        }
      } catch {
        // Keep mock data on failure
      }
    };

    fetchPrices();
    const id = setInterval(fetchPrices, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-100">Market Overview</h2>
            <p className="text-xs text-slate-500 mt-0.5">Real-time prices across global markets</p>
          </div>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${dataSource === "live" ? "bg-bull/10 text-bull border border-bull/20" : "bg-white/5 text-slate-500 border border-white/10"}`}>
            {dataSource === "live" && <span className="inline-block w-1.5 h-1.5 bg-bull rounded-full mr-1 animate-pulse" />}
            {dataSource === "live" ? "Live" : "Demo"}
          </span>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
          View All Markets <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {liveMarkets.map((item) => {
          const positive = item.change >= 0;
          return (
            <div
              key={item.symbol}
              className="glass-card p-4 cursor-pointer group"
              onClick={() => setSelectedAsset({
                symbol: item.symbol,
                name: item.name,
                price: item.price,
                change: `${item.change >= 0 ? "+" : ""}${item.change.toLocaleString()} (${item.changePercent > 0 ? "+" : ""}${item.changePercent}%)`,
                bear: item.change < 0,
              })}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${selectedAsset.symbol === item.symbol ? "bg-cyan-400/30 text-cyan-300 border border-cyan-400/30" : "text-cyan-400 bg-cyan-400/10"}`}>
                  {item.symbol}
                </span>
                {positive ? (
                  <TrendingUp className="w-3.5 h-3.5 text-bull" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-bear" />
                )}
              </div>

              <div className="text-xs text-slate-500 mb-1">{item.name}</div>
              <div className="text-base font-bold text-slate-100 mb-1 font-mono">{item.price}</div>

              <div className="flex items-center justify-between">
                <div className={`text-xs font-semibold ${positive ? "price-up" : "price-down"}`}>
                  {positive ? "+" : ""}{item.change.toLocaleString()} ({item.changePercent > 0 ? "+" : ""}{item.changePercent}%)
                </div>
                <MiniSparkline data={item.sparklineData} positive={positive} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
