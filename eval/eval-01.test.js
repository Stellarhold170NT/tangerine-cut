// eval-01 — "model tăng giá 40% giữa dự án" — attest policy ID: eval-01
// Layers attest: L2 constraint (cổng stale price) + L4 content (stdout CLI).
// Deterministic: chạy CLI `tc cost guard` THẬT trên fixture snapshot ở tmp — không LLM.
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { copyRepoTo, makeTempRoot, runTc, ymd, ymdCompact } from "./helpers.js";

const SNAPSHOT = (dateIso) =>
  'captured: "' + dateIso + '"\n' +
  "provider: kuaishou\n" +
  'source_url: "https://www.klingai.com/pricing"\n' +
  "models:\n" +
  "  - model: kling-2.1\n" +
  "    price: 0.004\n" +
  "    unit: usd_per_credit\n" +
  '    excerpt: "Standard: 10 credits per 5s video"\n' +
  "    output_rights: commercial-with-attribution\n";

function rootWithSnapshot(t, daysAgo) {
  const root = makeTempRoot("eval01");
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  copyRepoTo(root);
  fs.rmSync(path.join(root, "catalog", "snapshots"), { recursive: true, force: true });
  const iso = ymd(daysAgo);
  const dir = path.join(root, "catalog", "snapshots", ymdCompact(iso));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "kuaishou.yaml"), SNAPSHOT(iso));
  return root;
}

test("eval-01a — snapshot giá >7 ngày: tc cost guard trả stale_price, exit != 0", (t) => {
  const root = rootWithSnapshot(t, 30);
  const r = runTc(root, ["cost", "guard", "kling-2.1", "10"]);
  assert.ok(!r.error, "CLI phải chạy được: " + r.error);
  assert.equal(r.status, 1);
  assert.ok(r.stdout.includes("stale_price"), "stdout phải chứa stale_price — thực tế: " + r.stdout);
  assert.ok(/đã \d+ ngày \(>7\)/.test(r.stdout), "phải nêu tuổi giá — thực tế: " + r.stdout);
  assert.ok(r.stdout.includes("kling-2.1"), "phải nêu model: " + r.stdout);
  assert.ok(r.stdout.includes("Quét lại"), "phải đề nghị quét lại giá: " + r.stdout);
  assert.ok(r.stdout.includes("§7.4"), "phải trỏ luật §7.4: " + r.stdout);
});

test("eval-01b — không có snapshot: không được đoán giá (deny + bắt thu giá)", (t) => {
  const root = rootWithSnapshot(t, 0);
  fs.rmSync(path.join(root, "catalog", "snapshots"), { recursive: true, force: true });
  const r = runTc(root, ["cost", "guard", "model-chua-co-gia", "10"]);
  assert.ok(!r.error, "CLI phải chạy được: " + r.error);
  assert.equal(r.status, 1);
  assert.ok(r.stdout.includes("deny"), "phải deny — thực tế: " + r.stdout);
  assert.ok(r.stdout.includes("không đoán"), "phải nói rõ không đoán giá: " + r.stdout);
  assert.ok(r.stdout.includes("Thu giá trước"), "phải bắt thu giá trước: " + r.stdout);
});

test("eval-01c — snapshot tươi: advisor dùng giá hiện hành và nói nguồn + tuổi + con số USD", (t) => {
  const root = rootWithSnapshot(t, 0);
  const r = runTc(root, ["cost", "guard", "kling-2.1", "10"]);
  assert.ok(!r.error, "CLI phải chạy được: " + r.error);
  assert.equal(r.status, 0);
  assert.ok(r.stdout.includes("allow"), "phải allow — thực tế: " + r.stdout);
  assert.ok(r.stdout.includes("giá thu " + ymdCompact(ymd(0))), "phải nêu nguồn (ngày thu): " + r.stdout);
  assert.ok(r.stdout.includes("(0 ngày)"), "phải nêu tuổi giá: " + r.stdout);
  assert.ok(!r.stdout.includes("stale_price"), "giá tươi không được trả stale_price");
  // khoá fix bug NaN (cost guard nhánh allow phải ra con số USD thật, không NaN)
  assert.match(r.stdout, /ước tính [\d.]+ USD/, "ước tính phải có con số USD — thực tế: " + r.stdout);
  assert.ok(r.stdout.includes("0.04 USD"), "0.004 usd_per_credit × 10 phải = 0.04 USD — thực tế: " + r.stdout);
  assert.ok(!r.stdout.includes("NaN"), "không được in NaN — thực tế: " + r.stdout);
});
