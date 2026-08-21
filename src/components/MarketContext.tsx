"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface MarketAsset {
  symbol: string;
  name: string;
  price: string;
  change: string;
  bear: boolean;
}

interface MarketContextType {
  selectedAsset: MarketAsset;
  setSelectedAsset: (asset: MarketAsset) => void;
}

const defaultAsset: MarketAsset = {
  symbol: "SPX",
  name: "S&P 500",
  price: "5,432.10",
  change: "-12.45 (-0.23%)",
  bear: true,
};

const MarketContext = createContext<MarketContextType>({
  selectedAsset: defaultAsset,
  setSelectedAsset: () => {},
});

export function useMarket() {
  return useContext(MarketContext);
}

export function MarketProvider({ children }: { children: ReactNode }) {
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset>(defaultAsset);
  return (
    <MarketContext.Provider value={{ selectedAsset, setSelectedAsset }}>
      {children}
    </MarketContext.Provider>
  );
}
