import { NextResponse } from "next/server";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
  thumbnail?: string;
  category: string;
}

export async function GET() {
  try {
    // Fetch from Yahoo Finance RSS feeds
    const feeds = [
      { url: "https://feeds.finance.yahoo.com/rss/2.0/headline?s=^GSPC&region=US&lang=en-US", category: "Market" },
      { url: "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD&region=US&lang=en-US", category: "Crypto" },
      { url: "https://feeds.finance.yahoo.com/rss/2.0/headline?s=GC=F&region=US&lang=en-US", category: "Commodities" },
    ];

    const allNews: NewsItem[] = [];

    for (const feed of feeds) {
      try {
        const res = await fetch(feed.url, {
          headers: { "User-Agent": "Mozilla/5.0" },
        });

        if (!res.ok) continue;

        const text = await res.text();

        // Simple XML parsing for RSS items
        const items = text.match(/<item>([\s\S]*?)<\/item>/g) || [];

        for (const item of items.slice(0, 5)) {
          const title = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/)?.[1]
            || item.match(/<title>(.*?)<\/title>/)?.[1]
            || "";
          const description = item.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>/)?.[1]
            || item.match(/<description>(.*?)<\/description>/)?.[1]
            || "";
          const link = item.match(/<link>(.*?)<\/link>/)?.[1] || "";
          const pubDate = item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] || "";
          const source = item.match(/<source[^>]*>(.*?)<\/source>/)?.[1] || "Yahoo Finance";

          if (title) {
            allNews.push({
              id: `${feed.category}-${btoa(title).slice(0, 8)}`,
              title: title.replace(/<[^>]*>/g, "").trim(),
              summary: description.replace(/<[^>]*>/g, "").trim().substring(0, 200),
              source,
              url: link,
              publishedAt: pubDate,
              category: feed.category,
            });
          }
        }
      } catch (err) {
        console.error(`Failed to fetch feed ${feed.category}:`, err);
      }
    }

    return NextResponse.json({ news: allNews, timestamp: Date.now() });
  } catch (err) {
    return NextResponse.json({ news: [], timestamp: Date.now(), error: "Failed to fetch news" });
  }
}
