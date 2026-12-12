// test/init.test.js — kiểm tra tangerine init --harness <tên> --scope local|global
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { runInit } from "../src/tc-init.js";

test("runInit cài đủ rules, 11 agent (wutang) và 7 skill/slash-command cho antigravity local", (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tangerine-init-"));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const code = runInit(tmp, { harness: "antigravity", scope: "local" });
  assert.equal(code, 0);

  const rulesMd = fs.readFileSync(path.join(tmp, ".agents", "rules", "AGENTS.md"), "utf8");
  assert.ok(rulesMd.includes("wutang"), "rules/AGENTS.md phải chứa vai mặc định wutang");

  const agentsDir = path.join(tmp, ".agents", "agents");
  assert.ok(fs.existsSync(path.join(agentsDir, "wutang.md")), "phải có agents/wutang.md");
  const wutangMd = fs.readFileSync(path.join(agentsDir, "wutang.md"), "utf8");
  assert.match(wutangMd, /^tools:\s*\[.*run_command.*invoke_subagent.*\]$/m, "wutang phải có tools run_command và invoke_subagent");
  const qcMd = fs.readFileSync(path.join(agentsDir, "tc-kiem-tra.md"), "utf8");
  assert.match(qcMd, /^tools:\s*\[.*run_command.*\]$/m, "tc-kiem-tra phải có run_command để chạy validate/assets verify");
  assert.doesNotMatch(qcMd, /^tools:.*(write_file|edit_file)/m, "tc-kiem-tra giữ quyền chỉ đọc");
  const agentFiles = fs.readdirSync(agentsDir).filter((f) => f.endsWith(".md"));
  assert.equal(agentFiles.length, 11, "phải có đủ 11 agent");

  for (const name of ["tangerine-cut", "viet-prompt", "tc-start", "tc-episode", "tc-shot", "tc-review", "tc-attest"]) {
    const skillPath = path.join(tmp, ".agents", "skills", name, "SKILL.md");
    assert.ok(fs.existsSync(skillPath), "thiếu skill " + name + "/SKILL.md");
    const content = fs.readFileSync(skillPath, "utf8");
    assert.match(content, new RegExp("^name:\\s*" + name + "$", "m"), name + " frontmatter thiếu name");
  }
});

test("runInit --harness dsh local: .dsh/skills/ + AGENTS.md + agents/ (11 vai)", (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tangerine-dsh-"));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const code = runInit(tmp, { harness: "dsh", scope: "local" });
  assert.equal(code, 0);

  for (const name of ["viet-prompt", "tc-start", "tc-episode", "tc-shot", "tc-review", "tc-attest"]) {
    const skillPath = path.join(tmp, ".dsh", "skills", name, "SKILL.md");
    assert.ok(fs.existsSync(skillPath), "thiếu .dsh/skills/" + name + "/SKILL.md");
    const content = fs.readFileSync(skillPath, "utf8");
    assert.match(content, new RegExp("^name:\\s*" + name + "$", "m"), name + " frontmatter thiếu name");
  }

  const agentsDir = path.join(tmp, "agents");
  const agentFiles = fs.readdirSync(agentsDir).filter((f) => f.endsWith(".md"));
  assert.equal(agentFiles.length, 11, "phải có đủ 11 agent ở workspace root cho AGENTS.md định tuyến");
  assert.ok(fs.existsSync(path.join(tmp, "AGENTS.md")), "thiếu AGENTS.md (DSH đọc làm chỉ dẫn agent)");
});

test("runInit --harness dsh global: cài vào $DSH_HOME/skills/ (rank user-dsh)", (t) => {
  const workRoot = fs.mkdtempSync(path.join(os.tmpdir(), "tangerine-dsh-ws-"));
  const fakeHome = fs.mkdtempSync(path.join(os.tmpdir(), "tangerine-dsh-home-"));
  const prevDshHome = process.env.DSH_HOME;
  process.env.DSH_HOME = fakeHome;
  t.after(() => {
    if (prevDshHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prevDshHome;
    fs.rmSync(workRoot, { recursive: true, force: true });
    fs.rmSync(fakeHome, { recursive: true, force: true });
  });

  const code = runInit(workRoot, { harness: "dsh", scope: "global" });
  assert.equal(code, 0);

  for (const name of ["viet-prompt", "tc-start", "tc-attest"]) {
    assert.ok(fs.existsSync(path.join(fakeHome, "skills", name, "SKILL.md")),
      "thiếu $DSH_HOME/skills/" + name + "/SKILL.md");
  }
  // scope global không ghi AGENTS.md/agents/ vào workspace (tránh đụng chỉ dẫn toàn cục)
  assert.ok(!fs.existsSync(path.join(workRoot, "agents")), "scope global không được copy agents/ vào workspace");
});

test("runInit --harness all local: cài cả 5 harness trong đó có dsh", (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tangerine-all-"));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const code = runInit(tmp, { harness: "all", scope: "local" });
  assert.equal(code, 0);
  assert.ok(fs.existsSync(path.join(tmp, ".dsh", "skills", "viet-prompt", "SKILL.md")), "all phải cài cả harness dsh");
  assert.ok(fs.existsSync(path.join(tmp, ".opencode", "opencode.json")), "all phải cài cả opencode");
  assert.ok(fs.existsSync(path.join(tmp, ".claude", "agents")), "all phải cài cả claude");
});

test("runInit --harness không hợp lệ → exit 2 với danh sách có dsh", (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tangerine-bad-"));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const code = runInit(tmp, { harness: "cursor" });
  assert.equal(code, 2);
});
