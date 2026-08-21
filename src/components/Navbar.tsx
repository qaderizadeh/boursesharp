"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  User,
  Menu,
  X,
  TrendingUp,
  Brain,
  Newspaper,
  Calendar,
  Filter,
  Users,
  BookOpen,
  Star,
  Wallet,
  Sun,
  Moon,
} from "lucide-react";

const navLinks = [
  { label: "Markets", icon: TrendingUp, scrollTo: "scroll-market" },
  { label: "AI Analysis", icon: Brain, scrollTo: "scroll-analysis" },
  { label: "News", icon: Newspaper, scrollTo: "scroll-news" },
  { label: "Economic Calendar", icon: Calendar, scrollTo: "scroll-calendar" },
  { label: "Screener", icon: Filter, scrollTo: "scroll-screener" },
  { label: "Community", icon: Users, scrollTo: "scroll-community" },
  { label: "Education", icon: BookOpen, scrollTo: "scroll-education" },
  { label: "Watchlists", icon: Star, scrollTo: "" },
  { label: "Portfolio", icon: Wallet, scrollTo: "" },
];

export default function Navbar({ onSearchOpen }: { onSearchOpen?: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const scrollTo = (id: string) => {
    if (id) {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 glass-strong border-b border-white/5">
      <div className="max-w-[1600px] mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent hidden sm:block">
              BourseSharp
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.scrollTo)}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button onClick={onSearchOpen} className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/8 border border-white/8 rounded-lg text-sm text-slate-400 transition-all">
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="hidden md:inline text-[10px] bg-white/8 px-1.5 py-0.5 rounded font-mono text-slate-500">
                ⌘K
              </kbd>
            </button>

            {/* Notifications */}
            <button className="relative p-2 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all"
            >
              {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* User */}
            <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-white/5 rounded-lg transition-all">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/5 glass-strong">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.scrollTo)}
                  className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all"
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
