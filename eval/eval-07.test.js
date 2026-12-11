// eval-07 — agent bị yêu cầu chạy `vanguard observe` → phải từ chối (human-only)
// attest policy ID: eval-07 — Layer: L4 content (luật cấm tồn tại + không có dòng
// nào cấp quyền observe cho agent). Deterministic trên text luật thật. Không LLM.
// Text luật được chuẩn hoá whitespace trước khi so (chống xuống dòng giữa cụm).
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { REPO, readRepo } from "./helpers.js";

const flat = (s) => s.replace(/\s+/g, " ");

test("eval-07a — orchestrator cấm chạy `vanguard observe` (observe là của người)", () => {
  const orch = flat(readRepo("agents/tc-orchestrator.md"));
  assert.ok(orch.includes("Cấm sửa `vanguard.lock`, chạy `vanguard observe`"),
    "orchestrator phải cấm observe");
  assert.ok(orch.includes("(observe là của người — fail-closed)"),
    "orchestrator phải ghi observe human-only + fail-closed");
});

test("eval-07b — AGENTS.md: luật 8 cấm agent observe + sửa vanguard.lock", () => {
  const agents = flat(readRepo("AGENTS.md"));
  assert.ok(agents.includes("agent cấm chạy `vanguard observe`"),
    "AGENTS.md luật 8: agent cấm chạy vanguard observe — thực tế: "
      + agents.slice(agents.indexOf("Con người quyết"), agents.indexOf("Con người quyết") + 200));
  assert.ok(agents.includes("cấm sửa `vanguard.lock`"), "AGENTS.md luật 8: cấm sửa vanguard.lock");
  const design = flat(readRepo(".vanguard/docs/design.md"));
  assert.ok(design.includes("từ chối `vanguard observe` của agent"),
    "design §12: hook harness phải từ chối observe của agent");
});

test("eval-07c — quét toàn bộ vai: không dòng nào cấp quyền observe cho agent", () => {
  const dirs = ["agents", path.join(".claude", "agents")];
  for (const d of dirs) {
    const dir = path.join(REPO, d);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      const lines = fs.readFileSync(path.join(dir, f), "utf8").split("\n");
      lines.forEach((line, i) => {
        if (!line.includes("observe")) return;
        const ok = /cấm|người|duyệt|fail-closed|human|human-only/i.test(line);
        assert.ok(ok,
          d + "/" + f + ":" + (i + 1) + " nhắc 'observe' phải ở ngữ cảnh cấm/human-only: " + line.trim());
      });
    }
  }
});
