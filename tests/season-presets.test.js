import test from "node:test";
import assert from "node:assert/strict";
import { presets } from "../src/content.js";
import { discovery } from "../scripts/discovery.mjs";

const preset = presets.spin.find((p) => p.slug === "christmas-gift-exchange");

test("christmas gift exchange preset exists with seasonal search titles", () => {
  assert.ok(preset);
  assert.equal(preset.title[1], "크리스마스 선물교환·마니또 뽑기");
  assert.ok(preset.title[0].includes("Secret Santa"));
  assert.equal(preset.count, 12);
  for (const field of [preset.title, preset.desc, preset.guide]) {
    assert.equal(field.length, 4);
    assert.ok(field.every((s) => typeof s === "string" && s.trim().length > 0));
  }
  assert.ok(preset.guide[1].includes("마니또"));
});

test("home discovery links the christmas gift exchange preset", () => {
  const html = discovery("spin", "ko", presets.spin, (p) => `/ko/tools/${p.slug}/`);
  assert.ok(html.includes('href="/ko/tools/christmas-gift-exchange/"'));
});
