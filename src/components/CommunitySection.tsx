"use client";

import { useState } from "react";
import {
  Users,
  TrendingUp,
  TrendingDown,
  MessageCircle,
  Heart,
  Share2,
  BarChart3,
  Award,
  Clock,
  ArrowRight,
  Plus,
} from "lucide-react";

interface Analyst {
  name: string;
  handle: string;
  avatar: string;
  followers: string;
  winRate: string;
  rank: string;
  reputation: number;
  badges: string[];
}

interface CommunityPost {
  author: Analyst;
  title: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  timeAgo: string;
  sentiment: "bullish" | "bearish";
  asset: string;
  chart?: boolean;
}

const topAnalysts: Analyst[] = [
  { name: "Sarah Chen", handle: "@sarahtrades", avatar: "SC", followers: "12.4K", winRate: "72%", rank: "#1", reputation: 9850, badges: ["🏆 Top Analyst", "📈 100+ Calls", "⚡ Quick Learner"] },
  { name: "Marcus Webb", handle: "@macro_marcus", avatar: "MW", followers: "8.7K", winRate: "68%", rank: "#2", reputation: 8420, badges: ["🎯 Macro Expert", "📊 Data Driven"] },
  { name: "Alex Rivera", handle: "@crypto_alex", avatar: "AR", followers: "15.2K", winRate: "65%", rank: "#3", reputation: 7890, badges: ["₿ Crypto Guru", "🔥 Hot Streak"] },
];

const communityPosts: CommunityPost[] = [
  {
    author: topAnalysts[0],
    title: "S&P 500 forming a bearish head & shoulders pattern on the daily chart",
    content:
      "Key neckline at 5,380. If we break below, measured move target is ~5,200. Watching volume confirmation closely. RSI divergence supports the bearish thesis.",
    likes: 342,
    comments: 48,
    shares: 23,
    timeAgo: "2h",
    sentiment: "bearish",
    asset: "SPX",
    chart: true,
  },
  {
    author: topAnalysts[1],
    title: "Gold breaking out of consolidation — next stop $2,500?",
    content:
      "Gold has been coiling in a tight range for weeks. Today's CPI data could be the catalyst. Support at $2,380 holds. Target $2,480-$2,500 on a clean break above $2,420.",
    likes: 256,
    comments: 31,
    shares: 15,
    timeAgo: "4h",
    sentiment: "bullish",
    asset: "XAU",
  },
  {
    author: topAnalysts[2],
    title: "Bitcoin ETF inflows are massive — institutional adoption accelerating",
    content:
      "Record $1.2B daily inflow yesterday. On-chain data shows supply squeeze tightening. Next resistance at $72K. If we clear that, price discovery mode begins.",
    likes: 518,
    comments: 67,
    shares: 42,
    timeAgo: "6h",
    sentiment: "bullish",
    asset: "BTC",
  },
];

export default function CommunitySection() {
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [followedAnalysts, setFollowedAnalysts] = useState<Set<string>>(new Set());
  const [sharedPosts, setSharedPosts] = useState<Set<number>>(new Set());

  const toggleLike = (idx: number) => {
    setLikedPosts(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx); else next.add(idx);
      return next;
    });
  };
  const toggleFollow = (handle: string) => {
    setFollowedAnalysts(prev => {
      const next = new Set(prev);
      if (next.has(handle)) next.delete(handle); else next.add(handle);
      return next;
    });
  };
  const toggleShare = (idx: number) => {
    setSharedPosts(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx); else next.add(idx);
      return next;
    });
  };
  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Community</h2>
          <p className="text-xs text-slate-500 mt-0.5">Professional financial social network</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded-lg hover:bg-cyan-500/20 transition-all">
            <Plus className="w-3.5 h-3.5" />
            Publish Analysis
          </button>
          <button className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Top Analysts Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-slate-300">Top Analysts</h3>
            </div>
            <div className="space-y-3">
              {topAnalysts.map((analyst) => (
                <div key={analyst.handle} className="p-2.5 bg-white/3 rounded-lg hover:bg-white/5 transition-all group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {analyst.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-200 truncate group-hover:text-cyan-400 transition-colors">
                        {analyst.name}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{analyst.handle}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-slate-500">{analyst.followers} followers</span>
                        <span className="text-[10px] text-bull font-semibold">{analyst.winRate} WR</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-amber-400 shrink-0">{analyst.rank}</span>
                  </div>
                  {/* Reputation & Badges */}
                  <div className="flex items-center gap-2 mt-2 ml-12">
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                        <span className="text-[6px] font-bold text-white">★</span>
                      </div>
                      <span className="text-[10px] font-semibold text-amber-400">{analyst.reputation.toLocaleString()}</span>
                      <span className="text-[9px] text-slate-600">pts</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5 ml-12">
                    {analyst.badges.map((badge) => (
                      <span key={badge} className="text-[8px] px-1.5 py-0.5 bg-white/5 rounded-full text-slate-500">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Topics */}
          <div className="glass-card p-4 mt-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Trending Topics</h3>
            <div className="flex flex-wrap gap-1.5">
              {["#FOMC", "#CPI", "#Gold", "#Bitcoin", "#SPX", "#Earnings", "#Fed", "#EURUSD"].map(
                (topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 text-[10px] text-slate-400 bg-white/5 hover:bg-cyan-500/10 hover:text-cyan-400 rounded-full cursor-pointer transition-all"
                  >
                    {topic}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="lg:col-span-3 space-y-4">
          {communityPosts.map((post, idx) => (
            <div key={idx} className="glass-card p-5">
              {/* Author Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
                  {post.author.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-200">{post.author.name}</span>
                    <span className="text-[10px] text-slate-500">{post.author.handle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-slate-600" />
                    <span className="text-[10px] text-slate-600">{post.timeAgo}</span>
                  </div>
                </div>
                <span
                  className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    post.sentiment === "bullish"
                      ? "bg-bull/10 text-bull border border-bull/20"
                      : "bg-bear/10 text-bear border border-bear/20"
                  }`}
                >
                  {post.sentiment === "bullish" ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {post.asset}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-sm font-bold text-slate-100 mb-2 leading-snug">{post.title}</h3>
              <p className="text-[12px] text-slate-400 leading-relaxed mb-3">{post.content}</p>

              {/* Chart placeholder */}
              {post.chart && (
                <div className="mb-3 h-32 rounded-lg bg-white/3 border border-white/5 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-slate-600" />
                  <span className="text-xs text-slate-600 ml-2">Interactive chart attached</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-5 pt-2 border-t border-white/5">
                <button onClick={() => toggleLike(idx)} className={`flex items-center gap-1.5 text-xs transition-colors ${likedPosts.has(idx) ? "text-bear" : "text-slate-500 hover:text-bear"}`}>
                  <Heart className={`w-3.5 h-3.5 ${likedPosts.has(idx) ? "fill-bear" : ""}`} />
                  <span>{post.likes + (likedPosts.has(idx) ? 1 : 0)}</span>
                </button>
                <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-cyan-400 transition-colors">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{post.comments}</span>
                </button>
                <button onClick={() => toggleShare(idx)} className={`flex items-center gap-1.5 text-xs transition-colors ${sharedPosts.has(idx) ? "text-cyan-400" : "text-slate-500 hover:text-cyan-400"}`}>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{post.shares + (sharedPosts.has(idx) ? 1 : 0)}</span>
                </button>
                <button onClick={() => toggleFollow(post.author.handle)} className={`ml-auto flex items-center gap-1.5 text-xs transition-colors ${followedAnalysts.has(post.author.handle) ? "text-bull" : "text-slate-500 hover:text-cyan-400"}`}>
                  <Users className="w-3.5 h-3.5" />
                  <span>{followedAnalysts.has(post.author.handle) ? "Following" : "Follow"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
