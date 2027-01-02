import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read = (p) => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8");
test("explore lists featured tools first and search supports q param", () => {
  const build = read("scripts/build.mjs");
  assert.doesNotMatch(build, /slice\(-100\)/);
  assert.match(build, /\.\.\.featured, \.\.\.presets\[kind\]\.filter/);
  assert.match(build, /id="catalog-empty"/);
  assert.match(build, /발표 순서, 자리 배치, 팀 나누기/);
  const site = read("src/site.js");
  assert.match(site, /URLSearchParams/);
  assert.match(site, /catalog-empty/);
});
