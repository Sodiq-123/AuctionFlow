import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { CoinFrame } from "@/components/ui";
import { isMetadataUri, parseTokenMetadata, safeLink } from "@/lib/token-metadata";

test("keeps well-formed fields", () => {
  const meta = { description: "A cat.", image: "ipfs://cid", website: "https://cat.test/", twitter: "https://x.com/cat", telegram: "https://t.me/cat" };
  assert.deepEqual(parseTokenMetadata({ ...meta, extra: 1 }), meta);
});

// Anyone can launch with metadata they wrote. {"image": 1} once threw while
// rendering, and one such coin took down the whole feed.
test("any JSON renders without throwing", () => {
  const values = [1, 0, true, null, [], {}, { a: 1 }, ["ipfs://x"], ""];
  for (const image of values) {
    for (const description of values) {
      const meta = parseTokenMetadata({ image, description });
      renderToString(createElement(CoinFrame, { image: meta.image, symbol: "A" }));
      renderToString(createElement("p", null, meta.description));
    }
  }
  for (const json of [null, 1, "x", [], undefined]) assert.deepEqual(parseTokenMetadata(json), {});
});

test("cuts a description longer than the create form allows", () => {
  assert.equal(parseTokenMetadata({ description: "x".repeat(100_000) }).description?.length, 500);
});

// An https:// host the creator runs would see every visitor's IP address and
// could change the content after launch.
test("only IPFS metadata and images are loaded", () => {
  assert.equal(isMetadataUri("ipfs://cid"), true);
  for (const uri of ["https://evil.test/m.json", "http://evil.test", "data:application/json,{}", "", undefined]) {
    assert.equal(isMetadataUri(uri), false);
  }
  assert.equal(parseTokenMetadata({ image: "https://evil.test/pixel.png" }).image, undefined);
});

test("links are http(s) only", () => {
  assert.equal(safeLink("javascript:alert(1)"), undefined);
  assert.equal(safeLink("https://cat.test"), "https://cat.test/");
  assert.equal(safeLink(undefined), undefined);
});
