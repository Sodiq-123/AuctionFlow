/** What a launch's metadataURI points at, reduced to what the app shows. Every field is optional. */
export type TokenMetadata = {
  description?: string;
  image?: string;
  twitter?: string;
  telegram?: string;
  website?: string;
};

/** The create form's limit; metadata pinned elsewhere can be any length. */
const MAX_DESCRIPTION = 500;

/**
 * Only IPFS is loaded: a host the creator runs would see the IP address of
 * everyone who opens the feed, and could change the content after launch.
 */
export function isMetadataUri(uri: string | undefined): boolean {
  return !!uri?.startsWith("ipfs://");
}

/**
 * The creator writes this JSON, so any field can be any type. A wrong type
 * reaching a component throws while rendering, which would let one coin take
 * down every page that lists it.
 */
export function parseTokenMetadata(json: unknown): TokenMetadata {
  if (typeof json !== "object" || json === null) return {};
  const fields = json as Record<string, unknown>;
  const text = (key: string) => {
    const value = fields[key];
    return typeof value === "string" && value !== "" ? value : undefined;
  };
  const image = text("image");
  const meta: TokenMetadata = {
    description: text("description")?.slice(0, MAX_DESCRIPTION),
    image: isMetadataUri(image) ? image : undefined,
    twitter: text("twitter"),
    telegram: text("telegram"),
    website: text("website"),
  };
  return Object.fromEntries(Object.entries(meta).filter(([, value]) => value !== undefined));
}

/** Only http(s) links are rendered, so metadata can't inject javascript: URLs. */
export function safeLink(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}
