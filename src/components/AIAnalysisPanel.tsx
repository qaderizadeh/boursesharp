"use client";

import {
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  BarChart3,
  ArrowRight,
  AlertCircle,
  Shield,
  Swords,
} from "lucide-react";

const scenarios = [
  {
    type: "Bullish",
    color: "text-bull",
    bg: "bg-bull/5",
    border: "border-bull/15",
    probability: 35,
    description:
      "Strong CPI miss could reignite rate cut expectations, pushing equities higher and weakening the dollar. Tech leads with a broad-based rally.",
    targets: ["SPX 5,550", "Gold $2,450", "BTC $72K"],
  },
  {
    type: "Neutral",
    color: "text-amber-400",
    bg: "bg-amber-400/5",
    border: "border-amber-400/15",
    probability: 40,
    description:
      "CPI in-line with expectations keeps the Fed on hold. Markets remain range-bound with selective positioning ahead of next week's events.",
    targets: ["SPX 5,400-5,500", "Gold $2,380-2,420", "BTC $65K-68K"],
  },
  {
    type: "Bearish",
    color: "text-bear",
    bg: "bg-bear/5",
    border: "border-bear/15",
    probability: 25,
    description:
      "Hot CPI print could trigger aggressive selling as rate cut hopes evaporate. Dollar surges, commodities weaken, and risk assets face heavy pressure.",
    targets: ["SPX 5,300", "Gold $2,350", "BTC $62K"],
  },
];

const analysisItems = [
  { label: "Trend", value: "Sideways-Bearish", icon: TrendingDown, color: "text-bear" },
  { label: "Support", value: "5,380 / 5,320", icon: Target, color: "text-cyan-400" },
  { label: "Resistance", value: "5,470 / 5,520", icon: Shield, color: "text-cyan-400" },
  { label: "Momentum", value: "Weak (RSI 42)", icon: Zap, color: "text-amber-400" },
  { label: "Volatility", value: "Elevated (VIX 22)", icon: BarChart3, color: "text-amber-400" },
  { label: "Structure", value: "Lower Highs", icon: Swords, color: "text-bear" },
];

export default function AIAnalysisPanel() {
  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">AI Analysis</h2>
          <p className="text-xs text-slate-500 mt-0.5">S&P 500 — Deep learning model assessment</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
          Full Report <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Analysis Grid */}
        <div className="lg:col-span-2 glass-card p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
            {analysisItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-white/3 rounded-xl p-3.5 border border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                    <span className="text-[11px] text-slate-500 font-medium">{item.label}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-200">{item.value}</div>
                </div>
              );
            })}
          </div>

          {/* Key Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white/3 rounded-xl p-3.5 border border-white/5">
              <span className="text-[11px] text-slate-500 font-medium">News Impact</span>
              <div className="text-sm font-semibold text-amber-400 mt-1">Moderate — Hawkish Fed</div>
            </div>
            <div className="bg-white/3 rounded-xl p-3.5 border border-white/5">
              <span className="text-[11px] text-slate-500 font-medium">Fundamental Drivers</span>
              <div className="text-sm font-semibold text-slate-300 mt-1">CPI, FOMC, Earnings</div>
            </div>
            <div className="bg-white/3 rounded-xl p-3.5 border border-white/5">
              <span className="text-[11px] text-slate-500 font-medium">Sentiment</span>
              <div className="text-sm font-semibold text-bear mt-1">Fear (42/100)</div>
            </div>
          </div>
        </div>

        {/* Scenarios */}
        <div className="space-y-3">
          {scenarios.map((scenario) => (
            <div
              key={scenario.type}
              className={`glass-card p-4 border-l-2 ${
                scenario.type === "Bullish"
                  ? "border-l-bull"
                  : scenario.type === "Neutral"
                    ? "border-l-amber-400"
                    : "border-l-bear"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {scenario.type === "Bullish" ? (
                    <TrendingUp className={`w-4 h-4 ${scenario.color}`} />
                  ) : scenario.type === "Neutral" ? (
                    <AlertCircle className={`w-4 h-4 ${scenario.color}`} />
                  ) : (
                    <TrendingDown className={`w-4 h-4 ${scenario.color}`} />
                  )}
                  <span className={`text-sm font-bold ${scenario.color}`}>{scenario.type} Scenario</span>
                </div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${scenario.bg} ${scenario.color} border ${scenario.border}`}>
                  {scenario.probability}%
                </span>
              </div>
              <p className="text-[12px] text-slate-400 leading-relaxed mb-2">{scenario.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {scenario.targets.map((t) => (
                  <span key={t} className="text-[10px] font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 flex items-center gap-2 px-4 py-3 bg-amber-500/5 border border-amber-500/10 rounded-xl">
        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
        <p className="text-[11px] text-amber-400/80">
          Educational information only. Not investment advice. Past performance does not guarantee future results.
        </p>
      </div>
    </section>
  );
}
