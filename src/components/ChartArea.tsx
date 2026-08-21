"use client";

import { useState, useEffect } from "react";
import {
  Maximize2,
  Settings,
  BarChart3,
  CandlestickChartIcon,
  Activity,
  Layers,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import { useMarket } from "./MarketContext";

interface ApiCandle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

const timeframes = ["1m", "5m", "15m", "1H", "4H", "1D", "1W", "1M"];
const indicators = ["MA", "EMA", "Bollinger", "RSI", "MACD", "Volume", "VWAP"];

const assets = [
  { symbol: "SPX", name: "S&P 500", price: "5,432.10", change: "-12.45 (-0.23%)", bear: true },
  { symbol: "NDX", name: "Nasdaq 100", price: "19,234.50", change: "+45.20 (+0.24%)", bear: false },
  { symbol: "DJI", name: "Dow Jones", price: "39,876.30", change: "-156.80 (-0.39%)", bear: true },
  { symbol: "XAU", name: "Gold", price: "2,412.80", change: "+18.50 (+0.77%)", bear: false },
  { symbol: "BTC", name: "Bitcoin", price: "67,432.50", change: "+1,245.00 (+1.88%)", bear: false },
  { symbol: "ETH", name: "Ethereum", price: "3,567.80", change: "+45.20 (+1.28%)", bear: false },
  { symbol: "EURUSD", name: "EUR/USD", price: "1.0842", change: "-0.0032 (-0.29%)", bear: true },
  { symbol: "DXY", name: "USD Index", price: "104.85", change: "+0.42 (+0.40%)", bear: false },
];

// Generate realistic-looking candlestick data
function generateCandleData(count: number) {
  const data = [];
  let price = 5420;
  for (let i = 0; i < count; i++) {
    const open = price;
    const change = (Math.random() - 0.48) * 25;
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * 15;
    const low = Math.min(open, close) - Math.random() * 15;
    const volume = Math.floor(Math.random() * 5000000 + 1000000);
    data.push({ time: i, open, close, high, low, volume });
    price = close;
  }
  return data;
}

function CandlestickChartSvg({ apiCandles }: { apiCandles?: ApiCandle[] }) {
  const candles = apiCandles && apiCandles.length > 0 ? apiCandles : generateCandleData(60);
  const allPrices = candles.flatMap((c) => [c.high, c.low]);
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  const range = maxPrice - minPrice;
  const chartHeight = 280;
  const chartWidth = 800;
  const candleWidth = (chartWidth / candles.length) * 0.7;
  const gap = (chartWidth / candles.length) * 0.3;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight + 40}`} className="w-full min-w-[600px]">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = (i / 5) * chartHeight;
          const price = maxPrice - (i / 5) * range;
          return (
            <g key={i}>
              <line x1="0" y1={y} x2={chartWidth} y2={y} stroke="rgba(148,163,184,0.06)" strokeWidth="1" />
              <text x="5" y={y - 4} fill="rgba(148,163,184,0.3)" fontSize="9" fontFamily="JetBrains Mono, monospace">
                {price.toFixed(0)}
              </text>
            </g>
          );
        })}

        {/* Volume bars */}
        {candles.map((candle, i) => {
          const x = i * (candleWidth + gap) + gap / 2;
          const maxVol = Math.max(...candles.map((c) => c.volume));
          const volHeight = (candle.volume / maxVol) * 50;
          const bullish = candle.close >= candle.open;
          return (
            <rect
              key={`vol-${i}`}
              x={x}
              y={chartHeight - volHeight + 5}
              width={candleWidth}
              height={volHeight}
              fill={bullish ? "rgba(0,220,130,0.15)" : "rgba(255,71,87,0.15)"}
              rx="1"
            />
          );
        })}

        {/* Candles */}
        {candles.map((candle, i) => {
          const x = i * (candleWidth + gap) + gap / 2;
          const bullish = candle.close >= candle.open;
          const bodyTop = Math.max(candle.open, candle.close);
          const bodyBottom = Math.min(candle.open, candle.close);
          const yHigh = ((maxPrice - candle.high) / range) * chartHeight;
          const yLow = ((maxPrice - candle.low) / range) * chartHeight;
          const yBodyTop = ((maxPrice - bodyTop) / range) * chartHeight;
          const yBodyBottom = ((maxPrice - bodyBottom) / range) * chartHeight;
          const bodyHeight = Math.max(yBodyBottom - yBodyTop, 1);
          const color = bullish ? "#00dc82" : "#ff4757";

          return (
            <g key={`candle-${i}`}>
              {/* Wick */}
              <line
                x1={x + candleWidth / 2}
                y1={yHigh}
                x2={x + candleWidth / 2}
                y2={yLow}
                stroke={color}
                strokeWidth="1"
              />
              {/* Body */}
              <rect
                x={x}
                y={yBodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={bullish ? "rgba(0,220,130,0.8)" : color}
                stroke={color}
                strokeWidth="0.5"
                rx="1"
              />
            </g>
          );
        })}

        {/* Moving average line */}
        <polyline
          points={candles
            .map((candle, i) => {
              const x = i * (candleWidth + gap) + gap / 2 + candleWidth / 2;
              const avg = candles.slice(Math.max(0, i - 9), i + 1).reduce((s, c) => s + c.close, 0) / Math.min(i + 1, 10);
              const y = ((maxPrice - avg) / range) * chartHeight;
              return `${x},${y}`;
            })
            .join(" ")}
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.5"
          opacity="0.6"
        />

        {/* Price labels */}
        <text x={chartWidth - 5} y={15} fill="rgba(34,211,238,0.6)" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="end">
          {candles[candles.length - 1].close.toFixed(1)}
        </text>
      </svg>
    </div>
  );
}

export default function ChartArea() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1H");
  const [selectedIndicator, setSelectedIndicator] = useState<string[]>(["MA", "Volume"]);
  const [assetDropdownOpen, setAssetDropdownOpen] = useState(false);
  const { selectedAsset, setSelectedAsset } = useMarket();

  // Match context asset to local list for dropdown highlighting
  const selectedIdx = assets.findIndex(a => a.symbol === selectedAsset.symbol);

  const [apiCandles, setApiCandles] = useState<ApiCandle[]>([]);

  const rangeMap: Record<string, { range: string; interval: string }> = {
    "1m": { range: "1d", interval: "1m" },
    "5m": { range: "1d", interval: "5m" },
    "15m": { range: "5d", interval: "15m" },
    "1H": { range: "5d", interval: "30m" },
    "4H": { range: "1mo", interval: "1h" },
    "1D": { range: "3mo", interval: "1d" },
    "1W": { range: "1y", interval: "1wk" },
    "1M": { range: "5y", interval: "1mo" },
  };

  useEffect(() => {
    const rc = rangeMap[selectedTimeframe];
    if (!rc) return;
    const fetchCandles = async () => {
      try {
        const res = await fetch(`/api/chart?symbol=${selectedAsset.symbol}&range=${rc.range}&interval=${rc.interval}`);
        const data = await res.json();
        if (data.candles?.length > 0) setApiCandles(data.candles);
      } catch { setApiCandles([]); }
    };
    fetchCandles();
  }, [selectedAsset.symbol, selectedTimeframe]);

  const toggleIndicator = (ind: string) => {
    setSelectedIndicator((prev) =>
      prev.includes(ind) ? prev.filter((i) => i !== ind) : [...prev, ind]
    );
  };

  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="glass-strong rounded-2xl overflow-hidden">
        {/* Chart Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setAssetDropdownOpen(!assetDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/8 border border-white/10 rounded-lg transition-all"
              >
                <CandlestickChartIcon className="w-5 h-5 text-cyan-400" />
                <span className="text-sm font-bold text-slate-100">{selectedAsset.name}</span>
                <span className="text-xs text-slate-500">/ {selectedAsset.symbol}</span>
                <svg className={`w-3 h-3 text-slate-500 transition-transform ${assetDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {assetDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 glass-strong rounded-xl border border-white/10 shadow-2xl z-50 py-2">
                  {assets.map((asset, i) => (
                    <button
                      key={asset.symbol}
                      onClick={() => { setSelectedAsset(asset); setAssetDropdownOpen(false); }}
                      className={`flex items-center justify-between w-full px-4 py-2.5 text-sm hover:bg-white/5 transition-all ${
                        i === selectedIdx ? "text-cyan-400 bg-cyan-400/5" : "text-slate-300"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500 w-12">{asset.symbol}</span>
                        <span>{asset.name}</span>
                      </div>
                      <span className={`text-xs font-mono ${asset.bear ? "text-bear" : "text-bull"}`}>{asset.change}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold font-mono text-slate-100">{selectedAsset.price}</span>
              <span className={`text-sm font-semibold ${selectedAsset.bear ? "text-bear" : "text-bull"}`}>{selectedAsset.change}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Drawing tools */}
            <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">
              <button className="p-1.5 hover:bg-white/8 rounded text-slate-400 hover:text-cyan-400 transition-all">
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button className="p-1.5 hover:bg-white/8 rounded text-slate-400 hover:text-cyan-400 transition-all">
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button className="p-1.5 hover:bg-white/8 rounded text-slate-400 hover:text-cyan-400 transition-all">
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <button className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all">
              <Layers className="w-4 h-4" />
            </button>
            <button className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all">
              <Settings className="w-4 h-4" />
            </button>
            <button className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Timeframes */}
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setSelectedTimeframe(tf)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                selectedTimeframe === tf
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                  : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
              }`}
            >
              {tf}
            </button>
          ))}

          <div className="w-px h-5 bg-white/10 mx-2" />

          {/* Indicators */}
          <div className="flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-slate-600 mr-1" />
            {indicators.map((ind) => (
              <button
                key={ind}
                onClick={() => toggleIndicator(ind)}
                className={`px-2 py-1 text-[11px] font-medium rounded transition-all ${
                  selectedIndicator.includes(ind)
                    ? "bg-blue-500/15 text-blue-400 border border-blue-500/20"
                    : "text-slate-600 hover:text-slate-400 hover:bg-white/5"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="ml-auto">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded-lg hover:bg-cyan-500/20 transition-all">
              <BarChart3 className="w-3.5 h-3.5" />
              TradingView
            </button>
          </div>
        </div>

        {/* Chart */}
        <div className="chart-bg p-5">
          <CandlestickChartSvg apiCandles={apiCandles} />
        </div>
      </div>
    </section>
  );
}
