"use client";

import {
  BookOpen,
  TrendingUp,
  BarChart3,
  Shield,
  Brain,
  Coins,
  Landmark,
  Bitcoin,
  Gem,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

interface Course {
  title: string;
  category: string;
  icon: typeof BookOpen;
  description: string;
  lessons: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  color: string;
}

const courses: Course[] = [
  {
    title: "Technical Analysis Mastery",
    category: "Technical Analysis",
    icon: TrendingUp,
    description: "Master chart patterns, indicators, and price action strategies used by professional traders.",
    lessons: 24,
    level: "Intermediate",
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Fundamental Analysis Deep Dive",
    category: "Fundamental Analysis",
    icon: BarChart3,
    description: "Learn to analyze financial statements, economic indicators, and valuation metrics.",
    lessons: 18,
    level: "Intermediate",
    color: "from-blue-500 to-purple-600",
  },
  {
    title: "Risk Management Essentials",
    category: "Risk Management",
    icon: Shield,
    description: "Position sizing, stop losses, portfolio hedging, and capital preservation strategies.",
    lessons: 12,
    level: "Beginner",
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "Trading Psychology",
    category: "Trading Psychology",
    icon: Brain,
    description: "Master emotions, build discipline, and develop the mindset of successful traders.",
    lessons: 16,
    level: "Advanced",
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "Forex Market Fundamentals",
    category: "Forex",
    icon: Coins,
    description: "Currency pairs, central bank policy, interest rates, and macro trading.",
    lessons: 20,
    level: "Beginner",
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "Stock Market Investing",
    category: "Stocks",
    icon: Landmark,
    description: "From IPOs to blue chips — stock selection, portfolio construction, and market timing.",
    lessons: 22,
    level: "Beginner",
    color: "from-sky-500 to-cyan-600",
  },
  {
    title: "Cryptocurrency & DeFi",
    category: "Crypto",
    icon: Bitcoin,
    description: "Blockchain technology, crypto trading, DeFi protocols, and digital asset analysis.",
    lessons: 15,
    level: "Intermediate",
    color: "from-orange-500 to-amber-600",
  },
  {
    title: "Commodities Trading",
    category: "Commodities",
    icon: Gem,
    description: "Gold, oil, agricultural products — supply/demand dynamics and futures trading.",
    lessons: 14,
    level: "Intermediate",
    color: "from-yellow-500 to-amber-600",
  },
];

const levelColors = {
  Beginner: "bg-bull/10 text-bull border-bull/20",
  Intermediate: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Advanced: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

export default function EducationCenter() {
  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Education Center</h2>
          <p className="text-xs text-slate-500 mt-0.5">Master the markets with structured learning paths</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
          Browse All <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses.map((course) => {
          const Icon = course.icon;
          return (
            <div key={course.title} className="glass-card p-5 group cursor-pointer">
              {/* Icon */}
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5 text-white" />
              </div>

              {/* Category & Level */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{course.category}</span>
                <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded border ${levelColors[course.level]}`}>
                  {course.level}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors">
                {course.title}
              </h3>

              {/* Description */}
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4 line-clamp-3">
                {course.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{course.lessons} lessons</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Financial Glossary Quick Access */}
      <div className="mt-6 glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-slate-300">Financial Glossary</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            "Alpha", "Beta", "P/E Ratio", "RSI", "MACD", "Bollinger Bands",
            "Moving Average", "Market Order", "Limit Order", "Stop Loss",
            "Support", "Resistance", "Divergence", "Fibonacci",
          ].map((term) => (
            <button
              key={term}
              className="px-3 py-1.5 text-[11px] text-slate-400 bg-white/3 hover:bg-white/6 hover:text-cyan-400 border border-white/5 rounded-lg transition-all"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
