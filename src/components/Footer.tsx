"use client";

import { useState } from "react";
import { TrendingUp, Mail, ArrowRight, Check, AlertCircle } from "lucide-react";

const footerLinks = {
  Markets: ["Stocks", "Forex", "Crypto", "Commodities", "Indices", "ETFs", "Bonds"],
  Features: ["AI Analysis", "Screener", "Economic Calendar", "News", "Heatmap", "Sentiment"],
  Resources: ["Education", "Technical Analysis", "Glossary", "Webinars", "Blog", "API"],
  Company: ["About", "Careers", "Contact", "Privacy", "Terms", "Press"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubscribe = () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <footer className="relative mt-8">
      <div className="glow-line" />

      {/* Newsletter CTA */}
      <div className="px-4 lg:px-6 py-10 max-w-[1600px] mx-auto w-full">
        <div className="glass-strong rounded-2xl p-6 lg:p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-slate-100 mb-2">Stay Ahead of the Markets</h3>
            <p className="text-sm text-slate-400 mb-6 max-w-md mx-auto">
              Get AI-powered market insights, breaking news, and analysis delivered to your inbox every morning.
            </p>
            <div className="flex items-center justify-center gap-2 max-w-md mx-auto">
              <div className="flex items-center gap-2 flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl">
                <Mail className="w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
                  onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                  className="bg-transparent text-sm text-slate-200 placeholder-slate-600 outline-none flex-1"
                />
              </div>
              <button
                onClick={handleSubscribe}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/20"
              >
                {status === "success" ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                {status === "success" ? "Subscribed!" : "Subscribe"}
              </button>
            </div>
            {status === "error" && (
              <p className="flex items-center justify-center gap-1 mt-2 text-xs text-bear">
                <AlertCircle className="w-3 h-3" />
                Please enter a valid email address
              </p>
            )}
            {status === "success" && (
              <p className="flex items-center justify-center gap-1 mt-2 text-xs text-bull">
                <Check className="w-3 h-3" />
                Welcome aboard! Check your inbox for confirmation.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="px-4 lg:px-6 pb-8 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs text-slate-500 hover:text-cyan-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="section-divider mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              BourseSharp
            </span>
          </div>

          <p className="text-[11px] text-slate-600 text-center">
            © 2026 BourseSharp. AI-Powered Financial Intelligence Platform. All rights reserved.
          </p>

          <p className="text-[10px] text-slate-600 text-center md:text-right max-w-xs">
            Educational purposes only. Not financial advice. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </footer>
  );
}
