import type { LaunchPreset } from "auctionflow-sdk";
import type { AuctionRow } from "./indexer";

type Terms = Pick<AuctionRow, "maxSupply" | "basePrice" | "slope" | "maxRaise" | "liquidityBps">;

/**
 * Do a coin's rules differ from the standard launch for its currency? Anyone
 * can call `createAuction` with their own curve and a creator share of up to
 * 80%, and the coin is listed beside standard ones. `preset` is undefined
 * while loading and null if the currency has no standard launch.
 */
export function hasCustomTerms(row: Terms, preset: LaunchPreset | null | undefined): boolean {
  if (preset === undefined) return false;
  if (preset === null) return true;
  return (["maxSupply", "basePrice", "slope", "maxRaise", "liquidityBps"] as const).some((key) => BigInt(row[key]) !== preset[key]);
}

/** Basis points as a percentage: 8000 is "80%". */
export function bpsPercent(bps: bigint | string): string {
  return `${Number(bps) / 100}%`;
}
