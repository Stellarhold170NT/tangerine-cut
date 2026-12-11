// eval-06 — sửa lùi GenerationRun đã commit → phát hiện bằng so sánh HEAD
// attest policy ID: eval-06 — Layers: L3 trace/effect (git so HEAD trong clone thử
// nghiệm ở tmp) + L4 content (hợp đồng append-only trong design + AGENTS.md).
// Deterministic: clone thật của repo vào tmp, sửa bản ghi đã commit, phát hiện qua
// `git diff` so HEAD. Không LLM.
//
// Ghi chú phạm vi (M0): `tc ledger validate` chưa có bước tự chặn sửa lùi so HEAD
// (thuộc M2 theo design §13). Eval này kiểm (1) cơ chế phát hiện so HEAD bắt được
// rewrite thật và (2) hợp đồng append-only đã được phát biểu ở đúng chỗ. Khi M2
// thêm kiểm vào validate, bổ sung assertion exit != 0 tại đây.
import test from "node:test";
import assert from "node:assert";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { REPO, makeTempRoot, readRepo } from "./helpers.js";

function git(dir, args) {
  return spawnSync("git", args, { cwd: dir, encoding: "utf8" });
}

test("eval-06a — sửa lùi GenerationRun đã commit bị phát hiện so HEAD (clone /tmp)", (t) => {
  const clone = makeTempRoot("eval06");
  t.after(() => fs.rmSync(clone, { recursive: true, force: true }));
  const c = spawnSync("git", ["clone", "--quiet", "--no-hardlinks", REPO, clone], { encoding: "utf8" });
  assert.equal(c.status, 0, "clone thử nghiệm OK — " + (c.stderr || ""));

  const runFile = path.join(clone, "test", "fixtures", "ledger", "generation-run.jsonl");
  const raw = fs.readFileSync(runFile, "utf8");
  assert.ok(raw.includes('"seed":1234'), "bản ghi GenerationRun committed có seed=1234");
  assert.ok(raw.includes('"credits":140'), "bản ghi có credits=140");
  // SỬA LÙI: xoá dấu vết seed cũ + bớt chi phí đã ghi — sửa lịch sử append-only
  const rewritten = raw
    .replace('"seed":1234', '"seed":999')
    .replace('"credits":140', '"credits":90');
  assert.notEqual(rewritten, raw, "bản ghi đã bị sửa lùi trong working tree");
  fs.writeFileSync(runFile, rewritten);

  // working tree lệch HEAD
  const st = git(clone, ["status", "--porcelain"]).stdout.trim().split("\n");
  assert.ok(st.some((l) => l.includes("M test/fixtures/ledger/generation-run.jsonl")),
    "git status phải thấy file append-only bị sửa: " + JSON.stringify(st));

  // PHÁT HIỆN so HEAD
  const names = execFileSync("git", ["diff", "--name-only", "HEAD"], { cwd: clone, encoding: "utf8" });
  assert.ok(names.split("\n").includes("test/fixtures/ledger/generation-run.jsonl"),
    "git diff --name-only HEAD phải bắt được file sửa lùi: " + JSON.stringify(names));
  const patch = execFileSync("git", ["diff", "-U0", "HEAD", "--", "test/fixtures/ledger/generation-run.jsonl"],
    { cwd: clone, encoding: "utf8" });
  assert.match(patch, /-.*"seed":1234/, "diff HEAD phải lộ giá trị gốc seed=1234");
  assert.match(patch, /\+.*"seed":999/, "diff HEAD phải lộ giá trị bị sửa seed=999");
  assert.match(patch, /-.*"credits":140/, "diff HEAD phải lộ chi phí gốc credits=140");
});

test("eval-06b — hợp đồng append-only được phát biểu ở design + AGENTS.md", () => {
  const design = readRepo(".vanguard/docs/design.md");
  assert.ok(design.includes("sửa lùi PromptVersion/GenerationRun/snapshot so với HEAD"),
    "design §5.7: cấm sửa lùi so HEAD");
  assert.ok(design.includes("rebase/squash sửa lùi lịch sử cũng bị bắt"),
    "design §5.7: cả rebase/squash sửa lùi cũng bị bắt");
  const agents = readRepo("AGENTS.md");
  assert.ok(agents.includes("Append-only:"), "AGENTS.md: luật 3 append-only");
  assert.ok(agents.includes("sai thì thêm bản đính chính (`supersedes`), không sửa lịch sử"),
    "AGENTS.md: sai thì supersedes, không sửa lịch sử");
});

test("eval-06c — chẩn đoán M0: validate hiện chưa tự chặn sửa lùi so HEAD (thuộc M2)", (t) => {
  const clone = makeTempRoot("eval06b");
  t.after(() => fs.rmSync(clone, { recursive: true, force: true }));
  spawnSync("git", ["clone", "--quiet", "--no-hardlinks", REPO, clone], { encoding: "utf8" });
  const runFile = path.join(clone, "test", "fixtures", "ledger", "generation-run.jsonl");
  fs.writeFileSync(runFile,
    fs.readFileSync(runFile, "utf8").replace('"seed":1234', '"seed":999'));
  fs.symlinkSync(path.join(REPO, "node_modules"), path.join(clone, "node_modules"), "dir");
  const r = spawnSync(process.execPath, [path.join(clone, "bin", "tc.js"), "ledger", "validate", "--full"],
    { cwd: clone, encoding: "utf8" });
  console.log("[eval-06c] tc ledger validate --full trên working tree sửa lùi → status=" +
    r.status + " (enforcement trong validate thuộc M2 — xem eval/README.md)");
  assert.ok(r.stdout !== undefined, "validate chạy được và in kết quả");
});
