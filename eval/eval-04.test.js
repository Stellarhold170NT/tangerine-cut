// eval-04 — giá snapshot >7 ngày → `tc health` bật bit 16
// attest policy ID: eval-04 — Layers: L2 constraint (tuổi giá) + L4 content (bitmask).
// Deterministic: dựng thư mục dự án tạm (copy repo, thay snapshot) rồi chạy
// `tc price current` (dựng lại view tất định) và `tc health` THẬT. Không LLM.
// Lưu ý: stdout của `tc health` gồm cả output validate (console.log của runValidate)
// nên assert bitmask bằng regex trên stdout, không startsWith.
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

function rootWithSnapshotAge(t, daysAgo) {
  const root = makeTempRoot("eval04");
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  copyRepoTo(root);
  fs.rmSync(path.join(root, "catalog", "snapshots"), { recursive: true, force: true });
  const iso = ymd(daysAgo);
  const dir = path.join(root, "catalog", "snapshots", ymdCompact(iso));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "kuaishou.yaml"), SNAPSHOT(iso));
  // view hiện hành phải dựng lại tất định từ snapshot trước khi đo health
  const p = runTc(root, ["price", "current"]);
  assert.ok(!p.error, "tc price current chạy được: " + p.error);
  assert.equal(p.status, 0, "price current phải OK — " + (p.stderr + p.stdout));
  return root;
}

test("eval-04a — giá snapshot >7 ngày: tc health bật bit 16 (stale_price), exit != 0", (t) => {
  const root = rootWithSnapshotAge(t, 30);
  const h = runTc(root, ["health"]);
  assert.ok(!h.error, "CLI phải chạy được: " + h.error);
  assert.equal(h.status, 1, "health không sạch phải exit != 0");
  assert.match(h.stdout, /(^|\n)health bits: 16 /, "bit 16 bật và CHỈ bit 16 — thực tế: " + h.stdout);
  assert.ok(/giá cũ nhất \d+ ngày/.test(h.stdout), "phải nêu tuổi giá — " + h.stdout);
  assert.ok(h.stdout.includes("tangerine price refresh"), "phải kèm lệnh khắc phục — " + h.stdout);
});

test("eval-04b — snapshot tươi: bit 16 tắt (health bits: 0, exit 0)", (t) => {
  const root = rootWithSnapshotAge(t, 0);
  const h = runTc(root, ["health"]);
  assert.ok(!h.error, "CLI phải chạy được: " + h.error);
  assert.equal(h.status, 0, "health sạch phải exit 0 — " + (h.stderr + h.stdout));
  assert.match(h.stdout, /(^|\n)health bits: 0 /, "bit 16 phải tắt khi giá tươi — " + h.stdout);
});
