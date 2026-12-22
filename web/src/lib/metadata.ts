"use client";

import { useQuery } from "@tanstack/react-query";
import { resolveUri } from "./config";
import { isMetadataUri, parseTokenMetadata, type TokenMetadata } from "./token-metadata";

export function useTokenMetadata(uri: string | undefined) {
  return useQuery({
    queryKey: ["metadata", uri],
    enabled: isMetadataUri(uri),
    staleTime: Infinity, // content-addressed: it never changes
    retry: 1,
    queryFn: async (): Promise<TokenMetadata> => {
      const res = await fetch(resolveUri(uri!));
      if (!res.ok) throw new Error("Metadata unavailable");
      return parseTokenMetadata(await res.json());
    },
  });
}
