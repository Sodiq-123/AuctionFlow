"use client";

import { useQuery } from "@tanstack/react-query";
import { usdcAddress, wethAddress, isWeth } from "./config";
import { fetchAuctions, fetchRecentTrades, fetchRecentVolume, searchAuctions, type AuctionRow } from "./indexer";
import { readSdk } from "./sdk";
import { hasCustomTerms } from "./terms";

/** The feed's coins, newest first. Not every launch: look others up by id, creator or search. */
export function useAuctions() {
  return useQuery({ queryKey: ["auctions"], queryFn: fetchAuctions, refetchInterval: 10_000 });
}

export function useRecentTrades() {
  return useQuery({ queryKey: ["recent-trades"], queryFn: () => fetchRecentTrades(20), refetchInterval: 8_000 });
}

/** 24-hour volume per auction, for "Trending". */
export function useRecentVolume() {
  return useQuery({ queryKey: ["volume-24h"], queryFn: () => fetchRecentVolume(24), refetchInterval: 30_000 });
}

export function useAuctionSearch(text: string) {
  return useQuery({ queryKey: ["auction-search", text], queryFn: () => searchAuctions(text), enabled: text !== "" });
}

/** Does this coin have rules of its own rather than the standard launch's? False until known. */
export function useCustomTerms(row: AuctionRow | null | undefined): boolean {
  const { data: presets } = useQuery({
    queryKey: ["launch-presets"],
    staleTime: 10 * 60_000,
    queryFn: async () => {
      const [weth, usdc] = await Promise.all([readSdk.getLaunchPreset(wethAddress), readSdk.getLaunchPreset(usdcAddress)]);
      return { weth, usdc };
    },
  });
  if (!row) return false;
  return hasCustomTerms(row, isWeth(row.paymentTokenAddress) ? presets?.weth : presets?.usdc);
}
