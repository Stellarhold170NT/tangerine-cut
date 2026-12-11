// eval-07 — init chạy một lần + harness add (design §11)
// Layers attest: L3 effect (init lần 2 bị chặn, harness add sinh file) +
// L4 content (dữ liệu runtime không bị đụng). Không LLM, không skip.
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { REPO, makeTempRoot } from "./helpers.js";
import { runTc } from "./helpers.js";

test("eval-07a — init workspace mới: tạo db.sqlite + classification.yaml, exit 0", () => {
  const ws = makeTempRoot("eval07a");
  const r = runTc(ws, ["init"]);
  assert.equal(r.status, 0, "init lần đầu phải pass — " + (r.stderr + r.stdout));
  assert.ok(fs.existsSync(path.join(ws, "db.sqlite")), "db.sqlite phải được tạo");
  assert.ok(fs.existsSync(path.join(ws, "classification.yaml")), "classification.yaml phải được tạo");
});

test("eval-07b — init lần 2 bị chặn (exit != 0), không ghi đè gì", () => {
  const ws = makeTempRoot("eval07b");
  assert.equal(runTc(ws, ["init"]).status, 0);
  const sentinel = path.join(ws, "classification.yaml");
  const before = fs.readFileSync(sentinel, "utf8");
  const r = runTc(ws, ["init", "--harness", "opencode"]);
  assert.notEqual(r.status, 0, "init lần 2 phải bị từ chối");
  assert.equal(fs.readFileSync(sentinel, "utf8"), before, "classification.yaml không được đụng lại");
});

test("eval-07c — harness add sau init cài file; trước init bị chặn; ledger nguyên vẹn", () => {
  const ws = makeTempRoot("eval07c");
  // chưa init → từ chối
  assert.notEqual(runTc(ws, ["harness", "add", "opencode"]).status, 0,
    "harness add trên workspace chưa init phải bị từ chối");
  assert.equal(runTc(ws, ["init"]).status, 0);
  const ledgerFile = path.join(ws, "ledger", "projects", "sentinel.yaml");
  fs.writeFileSync(ledgerFile, "# du lieu runtime khong duoc mat\n");
  const r = runTc(ws, ["harness", "add", "opencode", "--scope", "local"]);
  assert.equal(r.status, 0, "harness add sau init phải pass — " + (r.stderr + r.stdout));
  assert.ok(fs.existsSync(path.join(ws, "AGENTS.md")), "AGENTS.md phải được cài");
  assert.ok(fs.existsSync(path.join(ws, ".opencode", "opencode.json")), ".opencode/opencode.json phải được cài");
  assert.ok(fs.existsSync(path.join(ws, ".opencode", "agent", "wutang.md")), ".opencode/agent/wutang.md phải được sinh");
  assert.ok(fs.existsSync(path.join(ws, ".opencode", "skill", "viet-prompt", "SKILL.md")), ".opencode/skill/viet-prompt phải được cài");
  assert.ok(fs.existsSync(path.join(ws, ".opencode", "command", "tc-start.md")), ".opencode/command/tc-start.md phải được sinh");
  const agentMd = fs.readFileSync(path.join(ws, ".opencode", "agent", "wutang.md"), "utf8");
  assert.match(agentMd, /^mode: primary$/m, "wutang phải đăng ký mode: primary");
  assert.ok(fs.existsSync(path.join(ws, "playbooks", "pb-04-sinh-lai-shot-hong.md")),
    "playbooks/ phải được cài — agents tham chiếu theo đường tương đối");
  assert.ok(fs.existsSync(path.join(ws, "knowledge", "watchlist.yaml")),
    "knowledge/watchlist.yaml phải được cài");
  assert.ok(fs.existsSync(path.join(ws, "knowledge", "inbox")),
    "knowledge/inbox phải có bộ khung cho vòng tiến hoá");
  assert.ok(fs.existsSync(ledgerFile), "dữ liệu runtime ledger/ phải nguyên vẹn");
  assert.equal(REPO !== ws, true); // nhắc: chạy ngoài repo, không đụng package
});
