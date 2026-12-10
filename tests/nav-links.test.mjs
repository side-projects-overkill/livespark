import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

describe("navbar brand navigation targets home route", () => {
  it("home.tsx brand links point to '/'", () => {
    const src = fs.readFileSync("src/app/pages/home.tsx", "utf8");
    const brandLinks = [...src.matchAll(/<a\s+[^>]*className="navbar-brand"[^>]*>/g)];
    assert.equal(
      brandLinks.length,
      3,
      `expected 3 navbar-brand links in home.tsx, got ${brandLinks.length}`,
    );
    for (const link of brandLinks) {
      assert.match(link[0], /href="\/"/, `brand link should have href="/": ${link[0]}`);
    }
    assert.doesNotMatch(src, /href="\/race(quiz|car)"/);
    // Verify onClick handler resets to landing for the join/create variants
    assert.match(
      src,
      /onClick=\{\(e\) => \{ e\.preventDefault\(\); setMode\("landing"\)/,
    );
  });

  it("host.tsx brand link points to '/'", () => {
    const src = fs.readFileSync("src/app/pages/host.tsx", "utf8");
    assert.match(src, /<a href="\/" className="navbar-brand">/);
    assert.doesNotMatch(src, /\/race(quiz|car)/);
    // join display label shows host without stale suffix
    assert.doesNotMatch(src, /\/racequiz/);
    assert.match(src, /window\.location\.host/);
  });

  it("audience.tsx brand and Go Home links point to '/'", () => {
    const src = fs.readFileSync("src/app/pages/audience.tsx", "utf8");
    assert.match(src, /<a href="\/" className="navbar-brand">/);
    assert.match(src, /<a href="\/"[^>]*>← Go Home<\/a>/);
    assert.doesNotMatch(src, /racequiz|racecar/);
  });

  it("results.tsx brand and New Session links point to '/'", () => {
    const src = fs.readFileSync("src/app/pages/results.tsx", "utf8");
    assert.match(src, /<a href="\/" className="navbar-brand">/);
    assert.match(src, /<a href="\/"[^>]*>← New Session<\/a>/);
    assert.doesNotMatch(src, /racequiz|racecar/);
  });

  it("worker.tsx routes '/' to HomePage", () => {
    const src = fs.readFileSync("src/worker.tsx", "utf8");
    assert.match(src, /route\("\/", HomePage\)/);
  });

  it("no stale racequiz/racecar references remain in src/", () => {
    const files = [
      "src/app/pages/home.tsx",
      "src/app/pages/host.tsx",
      "src/app/pages/audience.tsx",
      "src/app/pages/results.tsx",
    ];
    for (const f of files) {
      const src = fs.readFileSync(f, "utf8");
      assert.doesNotMatch(src, /racequiz/);
      assert.doesNotMatch(src, /racecar/);
    }
  });
});
