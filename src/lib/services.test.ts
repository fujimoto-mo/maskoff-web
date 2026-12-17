import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_SERVICES, SERVICES } from "./services.ts";
import manifest from "./images/manifest.json" with { type: "json" };

test("SERVICES: 表示中は 8 事業（TiPLY は非表示）、slug は一意の kebab-case、番号は 01〜08 の順", () => {
  assert.equal(ALL_SERVICES.length, 9);
  assert.equal(SERVICES.length, 8);
  assert.ok(!SERVICES.some((s) => s.slug === "tiply"));
  const slugs = ALL_SERVICES.map((s) => s.slug);
  assert.equal(new Set(slugs).size, 9);
  for (const s of ALL_SERVICES)
    assert.match(s.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, s.slug);
  SERVICES.forEach((s, i) =>
    assert.equal(s.num, String(i + 1).padStart(2, "0")),
  );
});

test("SERVICES: HOME のバッジに入る verb は 4 文字以内、英字ラベルは英数字（TiPLY のようなブランド表記の小文字は可）", () => {
  for (const s of SERVICES) {
    assert.ok(
      s.verb.length >= 2 && s.verb.length <= 4,
      `${s.slug}: verb "${s.verb}"`,
    );
    assert.match(s.en, /^[A-Za-z0-9 \-/]+$/, `${s.slug}: en "${s.en}"`);
  }
});

test("SERVICES: 本文・リード・タグ（1〜3 つ）が空でなく、画像は manifest に存在する", () => {
  const keys = Object.keys(manifest as Record<string, unknown>);
  for (const s of SERVICES) {
    assert.ok(s.title && s.lead && s.description, s.slug);
    assert.ok(s.tags.length >= 1 && s.tags.length <= 3, `${s.slug}: tags ${s.tags.length}`);
    assert.ok(
      s.tags.every((t) => t.trim().length > 0),
      s.slug,
    );
    assert.ok(
      keys.includes(s.image),
      `${s.slug}: ${s.image} が manifest に無い`,
    );
  }
});

test("SERVICES: imagePosition は cover の写真にだけ付け、CSS object-position の 2 値（例 50% 15%）。キャリア支援は顔が上寄りなので設定必須", () => {
  for (const s of SERVICES) {
    if (s.imagePosition === undefined) continue;
    assert.notEqual(s.imageFit, "contain", `${s.slug}: contain では意味がない`);
    assert.match(s.imagePosition, /^\S+ \S+$/, `${s.slug}: imagePosition "${s.imagePosition}"`);
  }
  const career = SERVICES.find((s) => s.slug === "career-support");
  assert.ok(career?.imagePosition, "career-support に imagePosition が必要");
});

test("SERVICES: cardFit は HOME・一覧のカードだけの収め方（未指定なら imageFit）", () => {
  for (const s of SERVICES) if (s.cardFit !== undefined) assert.ok(["cover", "contain"].includes(s.cardFit), s.slug);
});

test("SERVICES: kvAspect は「幅 / 高さ」の形式で、付けるなら manifest の画像寸法と同じ比", () => {
  const dims = manifest as Record<string, { width: number; height: number }>;
  for (const s of SERVICES) {
    if (s.kvAspect === undefined) continue;
    assert.match(s.kvAspect, /^\d+ \/ \d+$/, s.slug);
    assert.equal(s.kvAspect, `${dims[s.image].width} / ${dims[s.image].height}`, s.slug);
  }
});
