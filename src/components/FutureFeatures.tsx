"use client";

import {
  Star,
  Bell,
  Newspaper,
  Wallet,
  Bot,
  MessageSquare,
  GitCompare,
  GitBranch,
  Smartphone,
  Brain,
  ArrowRight,
  Lock,
} from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon: typeof Star;
  gradient: string;
  badge?: string;
}

const features: Feature[] = [
  {
    title: "Watchlists",
    description: "Create and manage custom watchlists. Track your favorite assets across markets with real-time updates.",
    icon: Star,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Price Alerts",
    description: "Set smart price alerts with custom conditions. Get notified instantly via push, email, or SMS.",
    icon: Bell,
    gradient: "from-red-500 to-pink-600",
  },
  {
    title: "News Alerts",
    description: "AI-powered news monitoring. Get alerts for news that matters to your portfolio and watchlist.",
    icon: Newspaper,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Portfolio Tracker",
    description: "Track your complete portfolio performance. Real-time P&L, allocation, and performance analytics.",
    icon: Wallet,
    gradient: "from-green-500 to-emerald-600",
  },
  {
    title: "AI Copilot",
    description: "Your personal AI assistant. Ask questions, get analysis, and receive market insights in natural language.",
    icon: Bot,
    gradient: "from-cyan-500 to-blue-600",
    badge: "Coming Soon",
  },
  {
    title: "AI Chat Analyst",
    description: "Interactive AI-powered market analyst. Deep dive into any asset with conversational analysis.",
    icon: MessageSquare,
    gradient: "from-purple-500 to-violet-600",
    badge: "Coming Soon",
  },
  {
    title: "Asset Comparison",
    description: "Compare multiple assets side-by-side. Performance, correlations, fundamentals, and technicals.",
    icon: GitCompare,
    gradient: "from-teal-500 to-cyan-600",
  },
  {
    title: "Correlation Analysis",
    description: "Advanced correlation matrix. Understand how assets move together and build better portfolios.",
    icon: GitBranch,
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "Smart Notifications",
    description: "AI-curated notifications. Only the alerts that matter, powered by your interests and portfolio.",
    icon: Smartphone,
    gradient: "from-pink-500 to-rose-600",
  },
  {
    title: "Predictive Event Impact Engine",
    description: "AI predicts how upcoming economic events will impact specific assets before they happen.",
    icon: Brain,
    gradient: "from-violet-500 to-fuchsia-600",
    badge: "Coming Soon",
  },
];

export default function FutureFeatures() {
  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Coming Soon</h2>
          <p className="text-xs text-slate-500 mt-0.5">Powerful features in development</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="glass-card p-4 group cursor-pointer relative overflow-hidden"
            >
              {/* Subtle gradient bg on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  {feature.badge && (
                    <span className="text-[9px] font-bold text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-1.5 py-0.5 rounded-full">
                      {feature.badge}
                    </span>
                  )}
                  {!feature.badge && (
                    <Lock className="w-3 h-3 text-slate-600 group-hover:text-slate-500 transition-colors" />
                  )}
                </div>

                <h3 className="text-xs font-bold text-slate-300 mb-1.5 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[10px] text-slate-600 leading-relaxed line-clamp-3">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
