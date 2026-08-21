import { NextResponse } from "next/server";
import { getQuotes } from "@/lib/yahoo";

const ALL_SYMBOLS = [
  "SPX", "NDX", "DJI", "XAU", "XAG", "WTI",
  "BTC", "ETH", "EURUSD", "DXY", "USDT", "US10Y",
  "VIX", "NVDA", "AAPL", "MSFT", "AMZN", "GOOG",
  "META", "TSLA", "SOL", "BNB", "XRP", "ADA", "DOGE",
];

export async function GET() {
  const quotes = await getQuotes(ALL_SYMBOLS);
  return NextResponse.json({ quotes, timestamp: Date.now() });
}
