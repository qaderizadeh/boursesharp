"use client";

import { TrendingUp, TrendingDown, Minus, Sparkles, ArrowRight, Zap, AlertTriangle, BarChart3 } from "lucide-react";

const marketDrivers = [
  { label: "Fed Rate Decision Impact", sentiment: "bearish" as const },
  { label: "Tech Earnings Beat", sentiment: "bullish" as const },
  { label: "Geopolitical Tensions", sentiment: "bearish" as const },
  { label: "China Stimulus Signals", sentiment: "bullish" as const },
];

const assetsUnderPressure = [
  { name: "EUR/USD", change: -0.82, reason: "Dollar strength" },
  { name: "US30", change: -1.24, reason: "Rate fears" },
  { name: "Crude Oil", change: -2.1, reason: "Demand outlook" },
];

const assetsBenefiting = [
  { name: "Gold", change: +1.45, reason: "Safe haven" },
  { name: "USD Index", change: +0.73, reason: "Risk-off" },
  { name: "BTC", change: +3.2, reason: "Inflation hedge" },
];

export default function HeroSection() {
  return (
    <section className="relative px-4 lg:px-6 py-8 max-w-[1600px] mx-auto w-full">
      <div className="glass-strong rounded-2xl p-6 lg:p-8 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">AI Market Today</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full">
                <div className="w-2 h-2 bg-bull rounded-full animate-pulse" />
                <span className="text-xs text-slate-400">Live Analysis</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* AI Confidence */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10">
                  <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="2.5" />
                    <circle
                      cx="18" cy="18" r="16" fill="none" stroke="#22d3ee" strokeWidth="2.5"
                      strokeDasharray="100.53" strokeDashoffset="20.11" strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-cyan-400">
                    80%
                  </span>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Confidence</div>
                  <div className="text-xs font-semibold text-cyan-400">High</div>
                </div>
              </div>

              {/* Sentiment Score */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10">
                  <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="2.5" />
                    <circle
                      cx="18" cy="18" r="16" fill="none" stroke="#ff4757" strokeWidth="2.5"
                      strokeDasharray="100.53" strokeDashoffset="60.32" strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-bear">
                    40
                  </span>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Sentiment</div>
                  <div className="text-xs font-semibold text-bear">Cautious</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Market Regime & Overview */}
            <div className="lg:col-span-2 space-y-5">
              {/* Market Regime */}
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <BarChart3 className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-semibold text-slate-300">Market Regime</h3>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge-bear px-3 py-1 rounded-full text-xs font-semibold">
                    Risk-Off Environment
                  </span>
                  <span className="text-xs text-slate-500">VIX elevated at 22.4</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Markets are navigating a cautious environment following the Federal Reserve&apos;s hawkish stance on rate cuts.
                  US Dollar strength is pressuring emerging markets and commodities, while gold benefits from safe-haven flows.
                  Tech earnings provide selective support but broader market breadth remains weak.
                </p>
              </div>

              {/* Major Drivers */}
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-semibold text-slate-300">Major Drivers</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {marketDrivers.map((driver) => (
                    <div
                      key={driver.label}
                      className="flex items-center gap-3 px-3 py-2.5 bg-white/3 rounded-lg border border-white/5"
                    >
                      {driver.sentiment === "bullish" ? (
                        <TrendingUp className="w-4 h-4 text-bull shrink-0" />
                      ) : driver.sentiment === "bearish" ? (
                        <TrendingDown className="w-4 h-4 text-bear shrink-0" />
                      ) : (
                        <Minus className="w-4 h-4 text-neutral shrink-0" />
                      )}
                      <span className="text-sm text-slate-300">{driver.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Assets Panel */}
            <div className="space-y-5">
              {/* Under Pressure */}
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-bear" />
                  <h3 className="text-sm font-semibold text-slate-300">Under Pressure</h3>
                </div>
                <div className="space-y-3">
                  {assetsUnderPressure.map((asset) => (
                    <div key={asset.name} className="flex items-center justify-between px-3 py-2.5 bg-bear/5 rounded-lg border border-bear/10">
                      <div>
                        <div className="text-sm font-medium text-slate-200">{asset.name}</div>
                        <div className="text-[11px] text-slate-500">{asset.reason}</div>
                      </div>
                      <span className="text-sm font-semibold text-bear">{asset.change}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefiting */}
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-bull" />
                  <h3 className="text-sm font-semibold text-slate-300">Benefiting</h3>
                </div>
                <div className="space-y-3">
                  {assetsBenefiting.map((asset) => (
                    <div key={asset.name} className="flex items-center justify-between px-3 py-2.5 bg-bull/5 rounded-lg border border-bull/10">
                      <div>
                        <div className="text-sm font-medium text-slate-200">{asset.name}</div>
                        <div className="text-[11px] text-slate-500">{asset.reason}</div>
                      </div>
                      <span className="text-sm font-semibold text-bull">+{asset.change}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Important Events */}
          <div className="mt-6 glass-card p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">📅 Important Events Today</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { time: "08:30", event: "US CPI (YoY)", impact: "High" },
                { time: "10:00", event: "ECB Rate Decision", impact: "High" },
                { time: "14:00", event: "Fed Chair Speech", impact: "Medium" },
                { time: "16:30", event: "Crude Oil Inventories", impact: "Low" },
              ].map((evt) => (
                <div key={evt.event} className="flex items-center gap-2 px-3 py-2 bg-white/3 rounded-lg border border-white/5 text-xs">
                  <span className="text-cyan-400 font-mono font-semibold">{evt.time}</span>
                  <span className="text-slate-300">{evt.event}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                      evt.impact === "High"
                        ? "bg-bear/10 text-bear"
                        : evt.impact === "Medium"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-white/5 text-slate-500"
                    }`}
                  >
                    {evt.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-5 flex justify-end">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30">
              <Sparkles className="w-4 h-4" />
              Read Full AI Report
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
