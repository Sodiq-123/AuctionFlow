// Forwards GraphQL queries to the indexer, which stays on the private network.

import { clientIp, RateLimiter, readBody } from "@/lib/request-limits";

const INDEXER_URL = process.env.INDEXER_URL ?? "http://localhost:42069";
const MAX_QUERY_BYTES = 10_000;

// An open coin page sends about 40 queries a minute, and people can share an address.
const queries = new RateLimiter(600, 60_000);

export async function POST(request: Request): Promise<Response> {
  if (queries.limited(clientIp(request))) return Response.json({ errors: [{ message: "Too many requests" }] }, { status: 429 });
  const body = await readBody(request, MAX_QUERY_BYTES);
  if (!body) return new Response("Query too large", { status: 413 });
  try {
    const upstream = await fetch(`${INDEXER_URL}/graphql`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      cache: "no-store",
    });
    return new Response(upstream.body, {
      status: upstream.status,
      headers: { "content-type": "application/json" },
    });
  } catch {
    return Response.json({ errors: [{ message: "Indexer unavailable" }] }, { status: 502 });
  }
}
