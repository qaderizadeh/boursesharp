"use client";

import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  up: boolean;
}

const baseSymbols = [
  { symbol: "SPX", price: 5432.10, change: -0.23 },
  { symbol: "NDX", price: 19234.50, change: 0.24 },
  { symbol: "DJI", price: 39876.30, change: -0.39 },
  { symbol: "XAU", price: 2412.80, change: 0.77 },
  { symbol: "XAG", price: 28.45, change: 1.14 },
  { symbol: "WTI", price: 78.23, change: -1.82 },
  { symbol: "BTC", price: 67432.50, change: 1.88 },
  { symbol: "ETH", price: 3567.80, change: 1.28 },
  { symbol: "EUR/USD", price: 1.0842, change: -0.29 },
  { symbol: "DXY", price: 104.85, change: 0.40 },
  { symbol: "US10Y", price: 4.35, change: 1.16 },
  { symbol: "VIX", price: 22.40, change: -3.20 },
];

function formatPrice(val: number, symbol: string): string {
  if (symbol === "EUR/USD") return val.toFixed(4);
  if (symbol === "US10Y") return val.toFixed(2) + "%";
  if (val > 10000) return val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (val > 100) return val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return val.toFixed(2);
}

export default function TickerStrip() {
  const [prices, setPrices] = useState<TickerItem[]>(
    baseSymbols.map((b) => ({ ...b, up: b.change >= 0 }))
  );

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch("/api/market");
        const data = await res.json();
        if (data.quotes?.length > 0) {
          const apiMap = new Map<string, { price: number; change: number; changePercent: number }>();
          data.quotes.forEach((q: { symbol: string; price: number; change: number; changePercent: number }) =>
            apiMap.set(q.symbol, q)
          );

          setPrices((prev) =>
            prev.map((item) => {
              const apiData = apiMap.get(item.symbol);
              if (apiData && apiData.price > 0) {
                return {
                  ...item,
                  price: apiData.price,
                  change: apiData.changePercent,
                  up: apiData.changePercent >= 0,
                };
              }
              return item;
            })
          );
        }
      } catch {
        // Keep existing prices on failure
      }
    };

    fetchPrices();
    const id = setInterval(fetchPrices, 30000);
    return () => clearInterval(id);
  }, []);

  const items = [...prices, ...prices];

  return (
    <div className="w-full overflow-hidden bg-white/[0.02] border-b border-white/5 py-2">
      <div className="ticker-strip flex items-center gap-8 whitespace-nowrap">
        {items.map((item, i) => (
          <div key={`${item.symbol}-${i}`} className="flex items-center gap-2 text-xs">
            <span className="font-mono font-semibold text-slate-400">{item.symbol}</span>
            <span className="font-mono text-slate-200">{formatPrice(item.price, item.symbol)}</span>
            <span className={`flex items-center gap-0.5 font-semibold ${item.up ? "text-bull" : "text-bear"}`}>
              {item.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {item.change >= 0 ? "+" : ""}{item.change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
