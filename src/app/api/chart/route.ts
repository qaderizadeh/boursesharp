import { NextRequest, NextResponse } from "next/server";
import { getCandles } from "@/lib/yahoo";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol") || "SPX";
  const range = searchParams.get("range") || "1d";
  const interval = searchParams.get("interval") || "5m";

  const candles = await getCandles(symbol, range, interval);
  return NextResponse.json({ candles, symbol, range, interval });
}
