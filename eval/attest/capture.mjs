#!/usr/bin/env node
// capture.mjs — bước CAPTURE CHỦ ĐỘNG của eval hành vi (attest: capture = deliberate step).
//
// Với mỗi (kịch bản × harness) trong ma trận (scenarios.mjs): dựng persona/system
// từ workspace ĐÃ CÀI thật (personas.mjs), gọi endpoint LLM tương thích OpenAI,
// lưu fixture tĩnh vào eval/attest/fixtures/<harness>--<K-Sxx>.json.
//
// Behavior tests (behavior.spec.mjs) chỉ chạy trên fixture tĩnh này — CI không gọi model
// (triết lý attest: zero model calls in CI; capture là bước người vận hành chủ động).
//
// Biến môi trường:
//   ATTEST_LLM_BASE_URL  — endpoint tương thích OpenAI, PHẢI gồm /v1 (mặc định http://127.0.0.1:20128/v1)
//   ATTEST_LLM_API_KEY   — API key (bắt buộc; KHÔNG BAO GIỜ ghi vào repo)
//   ATTEST_LLM_MODEL     — tên model (bỏ trống → lấy model đầu tiên từ /v1/models)
//   ATTEST_LLM_FALLBACK_HOSTS — host dự phòng (phân tách phẩy; đặt qua env, không hardcode IP vào git)
//
// Endpoint không truy được → thoát 0 với hướng dẫn rõ (không tạo fixture rác).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HARNESS_ORDER, SCENARIOS, fixtureId } from "./scenarios.mjs";
import { loadPersona } from "./personas.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES = path.join(HERE, "fixtures");
const SECRET_SCAN = /(sk-[A-Za-z0-9]{8,}|ghp_[A-Za-z0-9]{20,}|xox[bap]-)/;

const BASE_URL = (process.env.ATTEST_LLM_BASE_URL || "http://127.0.0.1:20128/v1").replace(/\/+$/, "");
const API_KEY = process.env.ATTEST_LLM_API_KEY || "";
const MODEL = process.env.ATTEST_LLM_MODEL || "";
const FALLBACK_HOSTS = (process.env.ATTEST_LLM_FALLBACK_HOSTS || "").split(",").map((s) => s.trim()).filter(Boolean);

function urls() {
  const out = [BASE_URL];
  for (const host of FALLBACK_HOSTS) {
    try {
      const u = new URL(BASE_URL);
      u.host = host;
      out.push(u.toString().replace(/\/+$/, ""));
    } catch { /* bỏ qua host lạ */ }
  }
  return out;
}

async function api(url, p, init) {
  const res = await fetch(`${url}${p}`, {
    ...init,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${API_KEY}`, ...(init && init.headers) },
  });
  const text = await res.text();
  let body;
  try { body = JSON.parse(text); } catch { body = text.slice(0, 400); }
  if (!res.ok) throw new Error(`HTTP ${res.status} ${p}: ${typeof body === "string" ? body : JSON.stringify(body).slice(0, 200)}`);
  return body;
}

async function probe() {
  const errors = [];
  for (const url of urls()) {
    try {
      const models = await api(url, "/models", { method: "GET" });
      const list = (models.data || []).map((m) => m.id);
      return { url, model: MODEL || list[0] || "", models: list };
    } catch (e) {
      errors.push(`${url}: ${e.message}`);
    }
  }
  throw new Error(errors.join(" | "));
}

async function chat(url, model, system, user) {
  const body = await api(url, "/chat/completions", {
    method: "POST",
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0,
    }),
  });
  const msg = body.choices && body.choices[0] && body.choices[0].message;
  return { text: (msg && msg.content) || "", usage: body.usage || null, model: body.model || model };
}

async function main() {
  if (!API_KEY) {
    console.log("✗ chưa cấu hình ATTEST_LLM_API_KEY — capture là bước chủ động, không chạy.");
    console.log("  ví dụ: ATTEST_LLM_BASE_URL=http://127.0.0.1:20128/v1 ATTEST_LLM_API_KEY=... node eval/attest/capture.mjs");
    process.exit(0);
  }

  let target;
  try {
    target = await probe();
  } catch (e) {
    console.log("✗ endpoint không truy được: " + e.message);
    console.log("  capture bỏ qua — behavior.spec sẽ skip kịch bản chưa capture. Không tạo fixture rác.");
    process.exit(0);
  }
  console.log(`✓ endpoint ${target.url} — models: ${target.models.slice(0, 5).join(", ")}${target.models.length > 5 ? " …" : ""}`);
  console.log(`  dùng model: ${target.model}`);

  fs.mkdirSync(FIXTURES, { recursive: true });
  let ok = 0; let fail = 0;

  for (const harness of HARNESS_ORDER) {
    const scenarios = SCENARIOS.filter((s) => s.harnesses.includes(harness));
    const persona = loadPersona(harness);
    for (const sc of scenarios) {
      const id = fixtureId(harness, sc.id);
      process.stdout.write(`  capture ${id} … `);
      try {
        const { text, usage, model } = await chat(target.url, target.model, persona.channelPersona, sc.prompt);
        if (SECRET_SCAN.test(text)) throw new Error("response chứa chuỗi giống secret — từ chối lưu (gitleaks fail-closed)");
        const fixture = {
          schema: "tc-attest-behavior/1",
          id,
          harness,
          scenario: { id: sc.id, kind: sc.kind, title: sc.title },
          sources: sc.sources,
          request: { system_chars: persona.channelPersona.length, user: sc.prompt },
          response: text,
          model,
          usage,
          captured_at: new Date().toISOString(),
        };
        fs.writeFileSync(path.join(FIXTURES, `${id}.json`), `${JSON.stringify(fixture, null, 2)}\n`);
        console.log(`ok (${text.length} chars)`);
        ok += 1;
      } catch (e) {
        console.log(`FAIL — ${e.message.slice(0, 160)}`);
        fail += 1;
      }
    }
  }

  console.log(`\n✓ capture xong: ${ok} fixture${fail ? `, ${fail} lỗi` : ""} → eval/attest/fixtures/`);
  process.exit(fail && ok === 0 ? 1 : 0);
}

main();
