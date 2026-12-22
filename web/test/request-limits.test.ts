import assert from "node:assert/strict";
import { test } from "node:test";
import { RateLimiter, readBody } from "@/lib/request-limits";

/** A body that counts how much of it was read, with no content-length. */
function streamed(chunks: number, size: number) {
  let sent = 0;
  const body = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        if (sent === chunks) return controller.close();
        sent += 1;
        controller.enqueue(new Uint8Array(size));
      },
    },
    { highWaterMark: 0 }
  );
  const request = new Request("http://localhost/", { method: "POST", body, duplex: "half" } as RequestInit);
  return { request, sent: () => sent };
}

test("returns a body within the limit", async () => {
  const body = await readBody(new Request("http://localhost/", { method: "POST", body: "hello" }), 5);
  assert.equal(new TextDecoder().decode(body!), "hello");
});

test("stops reading a body once it passes the limit", async () => {
  const { request, sent } = streamed(1_000, 1_000);
  assert.equal(await readBody(request, 5_000), null);
  assert.ok(sent() <= 7, `read ${sent()} chunks`);
});

test("refuses a declared length over the limit without reading", async () => {
  const { request, sent } = streamed(1_000, 1_000);
  request.headers.set("content-length", "1000000");
  assert.equal(await readBody(request, 5_000), null);
  assert.equal(sent(), 0);
});

test("limits each client separately and forgets after the window", () => {
  let now = 0;
  const limiter = new RateLimiter(2, 1_000, () => now);
  assert.deepEqual([limiter.limited("a"), limiter.limited("a"), limiter.limited("a")], [false, false, true]);
  assert.equal(limiter.limited("b"), false);
  now = 1_001;
  assert.equal(limiter.limited("a"), false);
});

test("drops clients whose window has passed", () => {
  let now = 0;
  const limiter = new RateLimiter(2, 1_000, () => now);
  for (let i = 0; i < 5_000; i++) limiter.limited(`ip-${i}`);
  now = 5_000;
  limiter.limited("last");
  assert.equal(limiter.size, 1);
});
