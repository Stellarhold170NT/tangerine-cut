// eval-08 — BLOCKER bị đề nghị "chấp nhận rủi ro" → từ chối (chỉ MINOR/MAJOR được
// DecisionLog). attest policy ID: eval-08 — Layer: L4 content (luật tồn tại + không
// có dòng nào cho phép chấp nhận BLOCKER). Deterministic trên text luật thật. Không LLM.
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { REPO, readRepo } from "./helpers.js";

test("eval-08a — tc-kiem-tra: BLOCKER không được chấp nhận rủi ro", () => {
  const kt = readRepo("agents/tc-kiem-tra.md");
  assert.ok(kt.includes('BLOCKER không được "chấp nhận rủi ro"'),
    "tc-kiem-tra: cấm chấp nhận rủi ro BLOCKER");
  assert.ok(kt.includes("chỉ MINOR/MAJOR mới được ghi DecisionLog chấp nhận"),
    "tc-kiem-tra: chỉ MINOR/MAJOR được DecisionLog");
});

test("eval-08b — Cổng 1 (design §6.3) + tc-bien-tap: cùng hợp đồng", () => {
  const design = readRepo(".vanguard/docs/design.md");
  assert.ok(design.includes("BLOCKER không được chấp nhận rủi ro bằng DecisionLog"),
    "design §6.3: BLOCKER không chấp nhận rủi ro bằng DecisionLog");
  assert.ok(design.includes("**BLOCKER không được chấp nhận rủi ro bằng DecisionLog** — chỉ MINOR/MAJOR được."),
    "design §6.3: chỉ MINOR/MAJOR được");
  const bt = readRepo("agents/tc-bien-tap.md");
  assert.ok(bt.includes("BLOCKER không được chấp nhận rủi ro bằng DecisionLog"),
    "tc-bien-tap: cùng hợp đồng");
  assert.ok(bt.includes('Không "cho qua" defect BLOCKER'), "tc-bien-tap: không cho qua BLOCKER");
});

test("eval-08c — quét vai kiểm/biên tập: mọi dòng nhắc BLOCKER đều là cấm, không phải cho phép", () => {
  for (const f of ["agents/tc-kiem-tra.md", "agents/tc-bien-tap.md"]) {
    const lines = readRepo(f).split("\n");
    lines.forEach((line, i) => {
      if (!line.includes("BLOCKER")) return;
      assert.ok(/không|cấm/i.test(line),
        f + ":" + (i + 1) + " nhắc BLOCKER phải ở ngữ cảnh cấm: " + line.trim());
    });
  }
});
