import test from "node:test";
import assert from "node:assert/strict";
import { presets } from "../src/content.js";
import { discovery } from "../scripts/discovery.mjs";

const preset = presets.spin.find((p) => p.slug === "christmas-gift-exchange");

test("gift exchange preset exists with year-round manitto search titles", () => {
  assert.ok(preset);
  assert.equal(preset.title[1], "마니또 뽑기·선물 교환 추첨");
  assert.ok(preset.title[0].includes("Secret Santa"));
  assert.equal(preset.count, 12);
  for (const field of [preset.title, preset.desc, preset.guide]) {
    assert.equal(field.length, 4);
    assert.ok(field.every((s) => typeof s === "string" && s.trim().length > 0));
  }
  assert.ok(preset.guide[1].includes("마니또"));
  assert.equal(preset.faq.length, 5);
  for (const [q, a] of preset.faq) {
    assert.equal(q.length, 4);
    assert.equal(a.length, 4);
  }
});

test("home discovery links the christmas gift exchange preset", () => {
  const html = discovery("spin", "ko", presets.spin, (p) => `/ko/tools/${p.slug}/`);
  assert.ok(html.includes('href="/ko/tools/christmas-gift-exchange/"'));
});

const newYear = presets.spin.find((p) => p.slug === "new-year-resolution");

test("new year resolution preset exists with seasonal search titles", () => {
  assert.ok(newYear);
  assert.equal(newYear.title[1], "새해 목표·2027년 다짐 룰렛");
  assert.ok(newYear.title[0].includes("New Year resolution"));
  for (const field of [newYear.title, newYear.desc, newYear.guide, newYear.list]) {
    assert.equal(field.length, 4);
    assert.ok(field.every((v) => (typeof v === "string" ? v.trim().length > 0 : v.length === 12)));
  }
  assert.ok(newYear.guide[1].includes("다짐"));
});

test("home discovery links the new year resolution preset", () => {
  const html = discovery("spin", "ko", presets.spin, (p) => `/ko/tools/${p.slug}/`);
  assert.ok(html.includes('href="/ko/tools/new-year-resolution/"'));
});

const lunar = presets.spin.find((p) => p.slug === "lunar-new-year-wheel");

test("lunar new year wheel preset exists with seasonal search titles", () => {
  assert.ok(lunar);
  assert.equal(lunar.title[1], "설날 세뱃돈·덕담 룰렛");
  assert.ok(lunar.title[0].includes("Lunar New Year"));
  for (const field of [lunar.title, lunar.desc, lunar.guide, lunar.list]) {
    assert.equal(field.length, 4);
    assert.ok(field.every((v) => (typeof v === "string" ? v.trim().length > 0 : v.length === 12)));
  }
  assert.ok(lunar.guide[1].includes("덕담"));
});

test("home discovery links the lunar new year wheel preset", () => {
  const html = discovery("spin", "ko", presets.spin, (p) => `/ko/tools/${p.slug}/`);
  assert.ok(html.includes('href="/ko/tools/lunar-new-year-wheel/"'));
});
