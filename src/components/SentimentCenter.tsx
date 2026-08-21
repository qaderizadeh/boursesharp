"use client";

import { TrendingUp, TrendingDown, Minus, BarChart3, MessageSquare, Newspaper, Gauge } from "lucide-react";

interface SentimentGauge {
  label: string;
  value: number;
  max: number;
  status: string;
  statusColor: string;
  description: string;
  icon: typeof TrendingUp;
  color: string;
}

const sentimentData: SentimentGauge[] = [
  {
    label: "Fear & Greed Index",
    value: 42,
    max: 100,
    status: "Fear",
    statusColor: "text-bear",
    description: "Markets showing fear amid rate uncertainty and geopolitical tensions",
    icon: Gauge,
    color: "#ff4757",
  },
  {
    label: "Risk Appetite",
    value: 38,
    max: 100,
    status: "Low",
    statusColor: "text-amber-400",
    description: "Institutional positioning defensive. Cash allocations increasing",
    icon: TrendingDown,
    color: "#f59e0b",
  },
  {
    label: "Volatility Index (VIX)",
    value: 22.4,
    max: 80,
    status: "Elevated",
    statusColor: "text-amber-400",
    description: "Above historical average. Expect continued market swings",
    icon: BarChart3,
    color: "#f59e0b",
  },
  {
    label: "Social Sentiment",
    value: 55,
    max: 100,
    status: "Slightly Bullish",
    statusColor: "text-bull",
    description: "Retail sentiment mildly positive on tech earnings and crypto",
    icon: MessageSquare,
    color: "#00dc82",
  },
  {
    label: "News Sentiment",
    value: 35,
    max: 100,
    status: "Bearish",
    statusColor: "text-bear",
    description: "Headlines dominated by Fed hawkishness and geopolitical risks",
    icon: Newspaper,
    color: "#ff4757",
  },
];

function SentimentGaugeComponent({ data }: { data: SentimentGauge }) {
  const Icon = data.icon;
  const percentage = (data.value / data.max) * 100;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-4 h-4" style={{ color: data.color }} />
        <h3 className="text-sm font-semibold text-slate-300">{data.label}</h3>
      </div>

      {/* Gauge */}
      <div className="relative mb-4">
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${percentage}%`,
              background: `linear-gradient(90deg, ${data.color}88, ${data.color})`,
              boxShadow: `0 0 12px ${data.color}40`,
            }}
          />
        </div>
        {/* Scale labels */}
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-slate-600">0</span>
          <span className="text-[9px] text-slate-600">{data.max / 2}</span>
          <span className="text-[9px] text-slate-600">{data.max}</span>
        </div>
      </div>

      {/* Value & Status */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-bold font-mono text-slate-100">
          {data.value}
          <span className="text-sm text-slate-500 ml-1">/ {data.max}</span>
        </span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${data.statusColor}`} style={{ background: `${data.color}15` }}>
          {data.status}
        </span>
      </div>

      <p className="text-[11px] text-slate-500 leading-relaxed">{data.description}</p>
    </div>
  );
}

export default function SentimentCenter() {
  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Market Sentiment Center</h2>
          <p className="text-xs text-slate-500 mt-0.5">Composite sentiment analysis across multiple data sources</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {sentimentData.map((data) => (
          <SentimentGaugeComponent key={data.label} data={data} />
        ))}
      </div>
    </section>
  );
}
