import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { fetchAuctions, fetchAuctionsById, fetchHoldings } from "@/lib/indexer";

type Body = { query: string; variables?: Record<string, unknown> };
const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

/** Answers each GraphQL request with `reply(body)` and records them. */
function stub(reply: (body: Body) => unknown): Body[] {
  const calls: Body[] = [];
  globalThis.fetch = async (_url, init) => {
    const body = JSON.parse(String(init?.body)) as Body;
    calls.push(body);
    return Response.json({ data: reply(body) });
  };
  return calls;
}

// 500 spam launches once pushed every older coin out of the feed.
test("the feed keeps traded and graduated coins that newer launches push out", async () => {
  stub(() => ({
    newest: { items: [{ id: "900", createdAt: "900" }] },
    traded: { items: [{ id: "7", createdAt: "7" }, { id: "900", createdAt: "900" }] },
    graduated: { items: [{ id: "3", createdAt: "3" }] },
  }));
  assert.deepEqual((await fetchAuctions()).map((a) => a.id), ["900", "7", "3"]);
});

test("coins are fetched by id, once each, in batches the proxy accepts", async () => {
  const calls = stub((b) => ({ auctions: { items: (b.variables!.ids as string[]).map((id) => ({ id })) } }));
  const ids = Array.from({ length: 1_200 }, (_, i) => String(i));
  const rows = await fetchAuctionsById([...ids, "5", "5"]);
  assert.equal(rows.length, 1_200);
  for (const call of calls) assert.ok(JSON.stringify(call).length < 10_000);
});

test("no ids, no request", async () => {
  const calls = stub(() => ({}));
  assert.deepEqual(await fetchAuctionsById([]), []);
  assert.equal(calls.length, 0);
});

// Migrated coins can be sent to anyone, so a wallet can be filled with junk.
test("holdings past the first page are loaded", async () => {
  const calls = stub((b) =>
    b.variables!.after
      ? { holdings: { items: [{ auctionId: "2" }], pageInfo: { hasNextPage: false, endCursor: "z" } } }
      : { holdings: { items: [{ auctionId: "1" }], pageInfo: { hasNextPage: true, endCursor: "c" } } }
  );
  assert.deepEqual((await fetchHoldings("0xAB")).map((h) => h.auctionId), ["1", "2"]);
  assert.equal(calls[1].variables!.after, "c");
});
