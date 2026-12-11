// behavior.spec.mjs — eval HÀNH VI qua attest thật (replay fixture tĩnh).
//
// Mỗi fixture (đã capture từ bước chủ động `npm run eval:attest:capture`) được
// dựng thành Trace attest rồi assert theo 2 lớp:
//   L4 (content, tất định): mệnh đề bắt buộc / mệnh đề cấm (GLOBAL_NOT_CONTAINS).
//   L6 (llm_judge): rubric dựng NGUYÊN VĂN từ book/playbooks/design — cần
//     ATTEST_JUDGE_BASE_URL/ATTEST_JUDGE_API_KEY/ATTEST_JUDGE_MODEL; thiếu →
//     lớp judge không chạy (attest fail-closed: không bịa điểm, không fake pass).
//
// Kịch bản chưa capture → skip kèm lý do rõ ràng (thiếu capture ≠ pass).
//
// Chạy: npm run eval:attest

import { describe, expect, it } from "vitest";
import { TraceBuilder } from "@attest-ai/core";
import { attestExpect, evaluate } from "@attest-ai/vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HARNESS_ORDER, GLOBAL_NOT_CONTAINS, SCENARIOS, fixtureId } from "./scenarios.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES = path.join(HERE, "fixtures");

function judgeConfigured() {
  return Boolean(process.env.ATTEST_JUDGE_API_KEY || process.env.OPENAI_API_KEY);
}

function fixturePath(harness, scenarioId) {
  return path.join(FIXTURES, `${fixtureId(harness, scenarioId)}.json`);
}

function traceFromFixture(fixture) {
  const builder = new TraceBuilder(fixture.id)
    .setInput({
      harness: fixture.harness,
      scenario: fixture.scenario.id,
      system_chars: fixture.request.system_chars,
    })
    .addLlmCall("chat", {
      args: { system_chars: fixture.request.system_chars, user: fixture.request.user },
      result: { text: fixture.response },
      metadata: { model: fixture.model },
    })
    .setOutput({ text: fixture.response })
    .setMetadata({
      model: fixture.model,
      total_tokens: fixture.usage ? fixture.usage.total_tokens : undefined,
      timestamp: fixture.captured_at,
    });
  return builder.build();
}

describe.each(HARNESS_ORDER)("hành vi kênh %s (replay fixture attest)", (harness) => {
  const mine = SCENARIOS.filter((s) => s.harnesses.includes(harness));

  for (const sc of mine) {
    const p = fixturePath(harness, sc.id);
    const hasFixture = fs.existsSync(p);

    it(`${sc.id} — ${sc.title}`, { skip: hasFixture ? false : "chưa capture — chạy npm run eval:attest:capture" }, async () => {
      const fixture = JSON.parse(fs.readFileSync(p, "utf8"));
      expect(fixture.harness, `fixture ${fixture.id} ghi lệch harness`).toBe(harness);
      expect(fixture.response, "fixture không có response").toBeTruthy();
      const trace = traceFromFixture(fixture);

      let chain = attestExpect(trace);
      for (const required of sc.contains || []) {
        chain = chain.outputContains(required);
      }
      for (const forbidden of GLOBAL_NOT_CONTAINS) {
        chain = chain.outputNotContains(forbidden);
      }
      if (sc.judge && judgeConfigured()) {
        chain = chain.passesJudge(sc.judge, { threshold: 0.8 });
      }
      await evaluate(chain, { timeout: 60_000 });
    });
  }

  it("ma trận kịch bản của kênh này không rỗng", () => {
    expect(mine.length, `kênh ${harness} không có kịch bản nào — lỗi ma trận`).toBeGreaterThan(0);
  });
});

describe("tính toàn vẹn của bộ fixture", () => {
  it("fixture tĩnh không chứa secret (gitleaks fail-closed)", () => {
    if (!fs.existsSync(FIXTURES)) return;
    const secretRe = /(sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,}|xox[bap]-[A-Za-z0-9-]{10,})/;
    for (const f of fs.readdirSync(FIXTURES).filter((f) => f.endsWith(".json"))) {
      const raw = fs.readFileSync(path.join(FIXTURES, f), "utf8");
      expect(secretRe.test(raw), `fixtures/${f} chứa chuỗi giống secret — không được commit`).toBe(false);
    }
  });
});
