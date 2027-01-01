import test from "node:test";
import assert from "node:assert/strict";
import { presets } from "../src/content.js";
import { translator } from "../src/i18n.js";
import { discovery } from "../scripts/discovery.mjs";

const teacherSlugs = [
  "class-list-picker",
  "presentation-order",
  "seat-assignment",
  "cleaning-duty",
  "classroom",
];
const bySlug = new Map(presets.spin.map((p) => [p.slug, p]));

test("teacher presets exist with Korean search titles and class-size defaults", () => {
  const expectedTitles = {
    "class-list-picker": "학급 명단 뽑기",
    "presentation-order": "발표 순서 뽑기·랜덤 순서 정하기",
    "seat-assignment": "자리 배치 뽑기",
    "cleaning-duty": "청소 당번 뽑기·학급 청소 구역 배정",
    classroom: "발표자 뽑기 룰렛·랜덤 이름 뽑기",
  };
  for (const slug of teacherSlugs) {
    const preset = bySlug.get(slug);
    assert.ok(preset, slug);
    assert.equal(preset.title[1], expectedTitles[slug]);
    assert.equal(preset.count, 24, slug);
    for (const field of [preset.title, preset.desc, preset.guide]) {
      assert.equal(field.length, 4, slug);
      assert.ok(field.every((s) => typeof s === "string" && s.trim().length > 0), slug);
    }
  }
});

test("classroom presenter landing has keyword title, focused desc and FAQ", () => {
  const preset = bySlug.get("classroom");
  assert.ok(preset.desc[1].includes("발표자"));
  assert.ok(preset.desc[1].includes("중복 없이"));
  assert.equal(preset.faq.length, 5);
  for (const [q, a] of preset.faq) {
    assert.equal(q.length, 4);
    assert.equal(a.length, 4);
    assert.ok(q.every((s) => s.trim().length > 0));
    assert.ok(a.every((s) => s.trim().length > 0));
  }
});

test("presentation order landing has keyword title, focused desc and FAQ", () => {
  const preset = bySlug.get("presentation-order");
  assert.ok(preset.desc[1].includes("발표 순서"));
  assert.ok(preset.desc[1].includes("랜덤"));
  assert.equal(preset.faq.length, 5);
  for (const [q, a] of preset.faq) {
    assert.equal(q.length, 4);
    assert.equal(a.length, 4);
    assert.ok(q.every((x) => x.trim().length > 0));
    assert.ok(a.every((x) => x.trim().length > 0));
  }
});

test("cleaning duty landing has keyword title, focused desc and FAQ", () => {
  const preset = bySlug.get("cleaning-duty");
  assert.ok(preset.desc[1].includes("청소 당번"));
  assert.ok(preset.desc[1].includes("랜덤"));
  assert.equal(preset.faq.length, 5);
  for (const [q, a] of preset.faq) {
    assert.equal(q.length, 4);
    assert.equal(a.length, 4);
    assert.ok(q.every((x) => x.trim().length > 0));
    assert.ok(a.every((x) => x.trim().length > 0));
  }
});

test("team generator landing has keyword title, focused desc and FAQ", () => {
  const preset = bySlug.get("team-generator");
  assert.equal(preset.title[1], "조 편성·팀 나누기 랜덤 프로그램");
  assert.ok(preset.desc[1].includes("조 편성"));
  assert.ok(preset.desc[1].includes("팀 나누기"));
  assert.equal(preset.count, 24);
  assert.equal(preset.guide.length, 4);
  assert.ok(preset.guide[1].includes("동명이인"));
  assert.ok(preset.guide[1].includes("출석번호"));
  assert.equal(preset.faq.length, 5);
  for (const [q, a] of preset.faq) {
    assert.equal(q.length, 4);
    assert.equal(a.length, 4);
    assert.ok(q.every((x) => x.trim().length > 0));
    assert.ok(a.every((x) => x.trim().length > 0));
  }
});

test("teacher guides and batch hint explain same-name students by class number", () => {
  for (const slug of teacherSlugs) {
    assert.ok(bySlug.get(slug).guide[1].includes("동명이인"), slug);
    assert.ok(bySlug.get(slug).guide[1].includes("출석번호"), slug);
  }
  const hint = translator("ko")("uniqueHint");
  assert.ok(hint.includes("동명이인"));
  assert.ok(hint.includes("출석번호"));
});

test("home discovery links the teacher presets", () => {
  const html = discovery("spin", "ko", presets.spin, (p) => `/ko/tools/${p.slug}/`);
  for (const slug of teacherSlugs.slice(0, 4))
    assert.ok(html.includes(`href="/ko/tools/${slug}/"`), slug);
  assert.ok(html.includes("동명이인이 있으면 어떻게 입력하나요?"));
});
