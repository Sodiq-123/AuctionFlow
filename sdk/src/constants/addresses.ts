import { Address } from "viem";
import { SupportedChainId } from "../types";

export const AUCTION_ADDRESSES: Record<SupportedChainId, Address> = {
  84532: "0x90ae8adfe275ab923b4f74c3958552ffb66b3547",
  8453: "0x0000000000000000000000000000000000000000", // not yet deployed
};

/** HeldTokensPlacer for each address above: it works with that deployment only. */
export const PLACER_ADDRESSES: Record<SupportedChainId, Address> = {
  84532: "0xde25da4f2da77518db37351b90b33edf7ee477cd",
  8453: "0x0000000000000000000000000000000000000000", // not yet deployed
};

export const USDC_ADDRESSES: Record<SupportedChainId, Address> = {
  84532: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
  8453: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
};

/** Wrapped ether: the same predeploy on Base and Base Sepolia. Auctions priced in it trade in plain ETH. */
export const WETH_ADDRESSES: Record<SupportedChainId, Address> = {
  84532: "0x4200000000000000000000000000000000000006",
  8453: "0x4200000000000000000000000000000000000006",
};
