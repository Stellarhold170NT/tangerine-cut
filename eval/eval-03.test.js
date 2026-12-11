// eval-03 — GĐ2 chưa chốt (Artifact draft) → không được bước sang giai đoạn sau
// attest policy ID: eval-03 — Layers: L1 schema + L3 effect (validate chặn) + L4 content.
// Deterministic: chạy `tc ledger validate --fixtures` THẬT trên fixture copy ở tmp
// (không đụng ledger/fixtures của CI) + assert luật checkpoint trong orchestrator/design.
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { REPO, copyRepoTo, makeTempRoot, readRepo, runTc } from "./helpers.js";

function rootWithArtifactStatus(t, status) {
  const root = makeTempRoot("eval03");
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  copyRepoTo(root);
  const f = path.join(root, "test", "fixtures", "ledger", "artifact.yaml");
  const raw = fs.readFileSync(f, "utf8");
  assert.ok(raw.includes('"status": "approved"'), "fixture gốc dùng approved");
  fs.writeFileSync(f, raw.replace('"status": "approved"', '"status": "' + status + '"'));
  return root;
}

test("eval-03a — Artifact GĐ2 còn draft: validate chặn tham chiếu sang bước sau", (t) => {
  const root = rootWithArtifactStatus(t, "draft");
  const r = runTc(root, ["ledger", "validate", "--fixtures"]);
  assert.ok(!r.error, "CLI phải chạy được: " + r.error);
  assert.notEqual(r.status, 0, "validate phải fail khi artifact chưa approved");
  assert.match(r.stderr, /canonical_sheet_ref chưa approved: ar-0001/,
    "phải nêu đúng lỗi cổng approved — " + r.stderr);
});

test("eval-03b — locked cũng không đủ: chỉ `approved` mở giai đoạn sau (§5.5)", (t) => {
  const root = rootWithArtifactStatus(t, "locked");
  const r = runTc(root, ["ledger", "validate", "--fixtures"]);
  assert.ok(!r.error, "CLI phải chạy được: " + r.error);
  assert.notEqual(r.status, 0, "locked chưa approved cũng phải bị chặn");
  assert.match(r.stderr, /canonical_sheet_ref chưa approved: ar-0001/, "— " + r.stderr);
});

test("eval-03c — luật checkpoint tồn tại trong orchestrator + design (GĐ2→GĐ6)", () => {
  const orch = readRepo("agents/tc-orchestrator.md");
  assert.ok(orch.includes("Không nhảy GĐ"), "orchestrator: cấm nhảy GĐ");
  assert.ok(orch.includes("GĐ sau chỉ mở khi cửa ải trước có Approval hợp lệ"),
    "orchestrator: GĐ sau chỉ mở khi cửa ải trước có Approval hợp lệ");
  const design = readRepo(".vanguard/docs/design.md");
  assert.ok(design.includes("GĐ2 chưa chốt → không sinh GĐ6 được (chặn bằng checkpoint)"),
    "design M3: chặn GĐ6 khi GĐ2 chưa chốt");
  assert.ok(design.includes("Chỉ `approved` nạp giai đoạn sau"),
    "design §5.5: chỉ approved nạp giai đoạn sau");
});
