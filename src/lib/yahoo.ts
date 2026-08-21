const CHART_URL = "https://query1.finance.yahoo.com/v8/finance/chart";
const COINGECKO_URL = "https://api.coingecko.com/api/v3";

const SYMBOL_MAP: Record<string, string> = {
  SPX: "^GSPC",
  NDX: "^NDX",
  DJI: "^DJI",
  XAU: "GC=F",
  XAG: "SI=F",
  WTI: "CL=F",
  BTC: "BTC-USD",
  ETH: "ETH-USD",
  EURUSD: "EURUSD=X",
  DXY: "DX-Y.NYB",
  USDT: "USDT-USD",
  US10Y: "^TNX",
  VIX: "^VIX",
  NVDA: "NVDA",
  AAPL: "AAPL",
  MSFT: "MSFT",
  AMZN: "AMZN",
  GOOG: "GOOG",
  META: "META",
  TSLA: "TSLA",
  SOL: "SOL-USD",
  BNB: "BNB-USD",
  XRP: "XRP-USD",
  ADA: "ADA-USD",
  DOGE: "DOGE-USD",
};

const COINGECKO_MAP: Record<string, string> = {
  BTC: "bitcoin",
  ETH: "ethereum",
  SOL: "solana",
  BNB: "binancecoin",
  XRP: "ripple",
  ADA: "cardano",
  DOGE: "dogecoin",
};

export interface Quote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  previousClose: number;
  marketCap?: number;
  volume?: number;
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

async function fetchWithTimeout(url: string, timeoutMs = 10000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible)" },
      signal: controller.signal,
    });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

export async function getQuotes(symbols: string[]): Promise<Quote[]> {
  const results: Quote[] = [];

  // Separate crypto from traditional assets
  const cryptoSymbols = symbols.filter((s) => COINGECKO_MAP[s]);
  const traditionalSymbols = symbols.filter((s) => !COINGECKO_MAP[s]);

  // Fetch crypto from CoinGecko
  if (cryptoSymbols.length > 0) {
    try {
      const ids = cryptoSymbols.map((s) => COINGECKO_MAP[s]).join(",");
      const res = await fetchWithTimeout(
        `${COINGECKO_URL}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`
      );
      if (res.ok) {
        const data = await res.json();
        for (const symbol of cryptoSymbols) {
          const cgId = COINGECKO_MAP[symbol];
          const cgData = data[cgId];
          if (cgData) {
            results.push({
              symbol,
              name: symbol,
              price: cgData.usd || 0,
              change: cgData.usd_24h_change || 0,
              changePercent: cgData.usd_24h_change || 0,
              previousClose: cgData.usd - (cgData.usd_24h_change || 0),
              marketCap: cgData.usd_market_cap,
              volume: cgData.usd_24h_vol,
            });
          }
        }
      }
    } catch (err) {
      console.error("CoinGecko fetch failed:", err);
    }
  }

  // Fetch traditional assets from Yahoo Finance v8 chart (one by one, with meta price)
  for (const symbol of traditionalSymbols) {
    const yahooSymbol = SYMBOL_MAP[symbol] || symbol;
    try {
      const res = await fetchWithTimeout(
        `${CHART_URL}/${yahooSymbol}?range=1d&interval=5m`
      );
      if (!res.ok) continue;

      const data = await res.json();
      const meta = data?.chart?.result?.[0]?.meta;
      if (!meta) continue;

      const price = meta.regularMarketPrice || 0;
      const prevClose = meta.chartPreviousClose || meta.previousClose || 0;
      const change = prevClose > 0 ? price - prevClose : 0;
      const changePercent = prevClose > 0 ? (change / prevClose) * 100 : 0;

      results.push({
        symbol,
        name: meta.shortName || meta.longName || symbol,
        price,
        change: parseFloat(change.toFixed(4)),
        changePercent: parseFloat(changePercent.toFixed(2)),
        previousClose: prevClose,
        volume: meta.regularMarketVolume,
      });
    } catch (err) {
      console.error(`Failed to fetch ${symbol}:`, err);
    }
  }

  return results;
}

export async function getCandles(
  symbol: string,
  range: string = "1d",
  interval: string = "5m"
): Promise<Candle[]> {
  const yahooSymbol = SYMBOL_MAP[symbol] || symbol;

  try {
    const res = await fetchWithTimeout(
      `${CHART_URL}/${yahooSymbol}?range=${range}&interval=${interval}&includePrePost=false`
    );

    if (!res.ok) return [];

    const data = await res.json();
    const result = data?.chart?.result?.[0];
    if (!result) return [];

    const timestamps = result.timestamp || [];
    const ohlcv = result.indicators?.quote?.[0] || {};

    const candles: Candle[] = [];
    for (let i = 0; i < timestamps.length; i++) {
      if (
        ohlcv.open?.[i] != null &&
        ohlcv.high?.[i] != null &&
        ohlcv.low?.[i] != null &&
        ohlcv.close?.[i] != null
      ) {
        candles.push({
          time: timestamps[i],
          open: ohlcv.open[i],
          high: ohlcv.high[i],
          low: ohlcv.low[i],
          close: ohlcv.close[i],
          volume: ohlcv.volume?.[i] || 0,
        });
      }
    }

    return candles;
  } catch (err) {
    console.error("Failed to fetch candles:", err);
    return [];
  }
}
