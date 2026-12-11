// test/init.test.js — kiểm tra tangerine init --harness antigravity --scope local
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
  const agentFiles = fs.readdirSync(agentsDir).filter((f) => f.endsWith(".md"));
  assert.equal(agentFiles.length, 11, "phải có đủ 11 agent");

  for (const name of ["tangerine-cut", "viet-prompt", "tc-start", "tc-episode", "tc-shot", "tc-review", "tc-attest"]) {
    const skillPath = path.join(tmp, ".agents", "skills", name, "SKILL.md");
    assert.ok(fs.existsSync(skillPath), "thiếu skill " + name + "/SKILL.md");
    const content = fs.readFileSync(skillPath, "utf8");
    assert.match(content, new RegExp("^name:\\s*" + name + "$", "m"), name + " frontmatter thiếu name");
  }
});
