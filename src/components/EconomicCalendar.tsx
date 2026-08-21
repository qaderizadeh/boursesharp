"use client";

import { Calendar, Clock, ArrowRight, AlertCircle } from "lucide-react";

interface CalendarEvent {
  time: string;
  country: string;
  countryFlag: string;
  event: string;
  importance: 1 | 2 | 3;
  forecast: string;
  previous: string;
  actual: string | null;
  volatility: string;
}

const events: CalendarEvent[] = [
  { time: "08:30", country: "US", countryFlag: "🇺🇸", event: "CPI (YoY)", importance: 3, forecast: "3.3%", previous: "3.4%", actual: null, volatility: "High" },
  { time: "08:30", country: "US", countryFlag: "🇺🇸", event: "Core CPI (MoM)", importance: 3, forecast: "0.3%", previous: "0.4%", actual: null, volatility: "High" },
  { time: "08:30", country: "US", countryFlag: "🇺🇸", event: "PPI (YoY)", importance: 2, forecast: "2.3%", previous: "2.2%", actual: null, volatility: "Medium" },
  { time: "08:30", country: "US", countryFlag: "🇺🇸", event: "Core PPI (MoM)", importance: 2, forecast: "0.2%", previous: "0.3%", actual: null, volatility: "Medium" },
  { time: "09:00", country: "EU", countryFlag: "🇪🇺", event: "ECB Interest Rate Decision", importance: 3, forecast: "4.50%", previous: "4.50%", actual: null, volatility: "High" },
  { time: "09:45", country: "EU", countryFlag: "🇪🇺", event: "ECB Press Conference", importance: 2, forecast: "—", previous: "—", actual: null, volatility: "Medium" },
  { time: "10:00", country: "US", countryFlag: "🇺🇸", event: "Federal Budget Balance", importance: 1, forecast: "-$165B", previous: "-$191B", actual: null, volatility: "Low" },
  { time: "13:00", country: "US", countryFlag: "🇺🇸", event: "10-Year Note Auction", importance: 2, forecast: "—", previous: "4.31%", actual: null, volatility: "Medium" },
  { time: "14:00", country: "US", countryFlag: "🇺🇸", event: "Fed Chair Powell Speech", importance: 3, forecast: "—", previous: "—", actual: null, volatility: "High" },
  { time: "14:00", country: "US", countryFlag: "🇺🇸", event: "FOMC Meeting Minutes", importance: 3, forecast: "—", previous: "—", actual: null, volatility: "High" },
  { time: "14:30", country: "US", countryFlag: "🇺🇸", event: "Crude Oil Inventories", importance: 2, forecast: "-1.5M", previous: "+3.6M", actual: null, volatility: "Medium" },
  { time: "19:00", country: "US", countryFlag: "🇺🇸", event: "Beige Book", importance: 2, forecast: "—", previous: "—", actual: null, volatility: "Medium" },
  { time: "23:50", country: "JP", countryFlag: "🇯🇵", event: "GDP (QoQ)", importance: 2, forecast: "-0.1%", previous: "-0.5%", actual: null, volatility: "Medium" },
  { time: "23:50", country: "JP", countryFlag: "🇯🇵", event: "GDP (YoY)", importance: 2, forecast: "-0.4%", previous: "-2.1%", actual: null, volatility: "Medium" },
  { time: "00:30", country: "AU", countryFlag: "🇦🇺", event: "Employment Change", importance: 2, forecast: "+25K", previous: "+61K", actual: null, volatility: "Medium" },
  { time: "00:30", country: "AU", countryFlag: "🇦🇺", event: "Unemployment Rate", importance: 3, forecast: "4.1%", previous: "4.0%", actual: null, volatility: "High" },
  { time: "01:00", country: "CN", countryFlag: "🇨🇳", event: "NFP / Non-Farm Payrolls (US)", importance: 3, forecast: "+180K", previous: "+272K", actual: null, volatility: "High" },
  { time: "02:00", country: "US", countryFlag: "🇺🇸", event: "ISM Manufacturing PMI", importance: 3, forecast: "51.0", previous: "49.2", actual: null, volatility: "High" },
  { time: "04:00", country: "US", countryFlag: "🇺🇸", event: "ISM Services PMI", importance: 3, forecast: "53.0", previous: "53.8", actual: null, volatility: "High" },
  { time: "06:00", country: "US", countryFlag: "🇺🇸", event: "Unemployment Claims", importance: 3, forecast: "225K", previous: "227K", actual: null, volatility: "High" },
];

const importanceStars = (level: 1 | 2 | 3) => {
  return Array.from({ length: 3 }, (_, i) => (
    <span
      key={i}
      className={`w-1.5 h-1.5 rounded-full ${
        i < level ? "bg-amber-400" : "bg-white/10"
      }`}
    />
  ));
};

export default function EconomicCalendar() {
  const groupedEvents = events.reduce<Record<string, CalendarEvent[]>>((acc, event) => {
    if (!acc[event.time]) acc[event.time] = [];
    acc[event.time].push(event);
    return acc;
  }, {});

  return (
    <section className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Economic Calendar</h2>
          <p className="text-xs text-slate-500 mt-0.5">Today&apos;s key economic events and data releases</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>August 21, 2026</span>
          </div>
          <button className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
            Full Calendar <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
          <span className="text-[10px] text-slate-500">High Impact</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
          </div>
          <span className="text-[10px] text-slate-500">Medium Impact</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
          </div>
          <span className="text-[10px] text-slate-500">Low Impact</span>
        </div>
      </div>

      {/* Calendar Table */}
      <div className="glass-card overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[80px_50px_1fr_100px_80px_80px_80px_80px] gap-2 px-5 py-3 bg-white/3 border-b border-white/5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          <span>Time</span>
          <span>Flag</span>
          <span>Event</span>
          <span className="text-center">Importance</span>
          <span className="text-right">Forecast</span>
          <span className="text-right">Previous</span>
          <span className="text-right">Actual</span>
          <span className="text-center">Volatility</span>
        </div>

        {/* Events */}
        {Object.entries(groupedEvents).map(([time, group]) =>
          group.map((event, idx) => {
            const isHigh = event.importance === 3;
            return (
              <div
                key={`${time}-${event.event}`}
                className={`grid grid-cols-[80px_50px_1fr_100px_80px_80px_80px_80px] gap-2 px-5 py-3 border-b border-white/3 hover:bg-white/3 transition-colors items-center ${
                  isHigh ? "bg-bear/[0.02]" : ""
                }`}
              >
                <span className="text-xs font-mono text-cyan-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-600" />
                  {event.time}
                </span>
                <span className="text-sm">{event.countryFlag}</span>
                <div>
                  <span className="text-xs font-medium text-slate-200">{event.event}</span>
                  <span className="text-[10px] text-slate-600 ml-2">{event.country}</span>
                </div>
                <div className="flex items-center justify-center gap-0.5">
                  {importanceStars(event.importance)}
                </div>
                <span className="text-xs font-mono text-slate-400 text-right">{event.forecast}</span>
                <span className="text-xs font-mono text-slate-500 text-right">{event.previous}</span>
                <span className={`text-xs font-mono text-right font-semibold ${
                  event.actual ? "text-bull" : "text-slate-600"
                }`}>
                  {event.actual || "—"}
                </span>
                <span className={`text-[10px] font-semibold text-center px-2 py-0.5 rounded ${
                  event.volatility === "High"
                    ? "bg-bear/10 text-bear"
                    : event.volatility === "Medium"
                      ? "bg-amber-400/10 text-amber-400"
                      : "bg-white/5 text-slate-500"
                }`}>
                  {event.volatility}
                </span>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
