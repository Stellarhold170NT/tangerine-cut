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
//   ATTEST_CAPTURE_ONLY     — chỉ capture các harness này (phân tách phẩy, vd "antigravity,dsh")
//   ATTEST_CAPTURE_REDO     — đặt 1 để capture lại fixture đã có (mặc định: bỏ qua — chạy tiếp chỗ dở)
//
// Endpoint không truy được → thoát 0 với hướng dẫn rõ (không tạo fixture rác).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HARNESS_ORDER, SCENARIOS, fixtureId } from "./scenarios.mjs";
import { repoRoot, loadPersona } from "./personas.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES = path.join(HERE, "fixtures");
// ghép chuỗi để source không chứa literal giống token (scanner fail-closed xử oan)
const SECRET_SCAN = new RegExp(`(${["s", "k", "-"].join("")}[A-Za-z0-9]{8,}|gh[p]_[A-Za-z0-9]{20,}|xo[x][bap]-)`);

// System prompt gửi model = persona kênh + NỘI DUNG file nguồn của kịch bản.
// Lý do: harness thật (agy/dsh/...) đọc được book/playbooks/knowledge — eval mô
// phỏng đúng khả năng đó bằng cách cấp nguồn trong ngữ cảnh, để phân biệt
// "trả lời SAI dù CÓ nguồn" (lỗi thật) với "từ chối vì KHÔNG có nguồn" (đúng luật).
function systemWithSources(persona, sc) {
  const parts = [persona];
  for (const rel of sc.sources || []) {
    const abs = path.join(repoRoot(), rel);
    let st = null;
    try { st = fs.statSync(abs); } catch { continue; }
    if (!st.isFile()) continue; // bỏ qua directory (vd .githooks/) — chỉ file đọc được mới inject
    parts.push(`\n\n--- TÀI LIỆU NGUỒN: ${rel} ---\n${fs.readFileSync(abs, "utf8")}`);
  }
  return parts.join("");
}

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

// Parser response LLM: một số gateway trả content-type text/event-stream nhưng
// body là JSON chat.completion HOÀN CHỈNH + đuôi SSE (trailing "data: // hoặc SSE thuần. JSON.parse thuần sẽ vỡ ở ký tự sau object đầu → phải rạch
// object JSON đầu bằng bộ đếm ngoặc (string-aware), nếu không mới ghép delta SSE.
export function parseLlmBody(text) {
  const s = String(text).trim();
  // SSE thuần: ghép delta.content của các chunk, usage = chunk cuối có usage
  if (s.startsWith("data:")) {
    let content = ""; let usage = null; let saw = false;
    for (const line of s.split("\n")) {
      const m = line.match(/^data:\s*(\{.*\})\s*$/);
      if (!m) continue;
      saw = true;
      try {
        const j = JSON.parse(m[1]);
        const d = j.choices && j.choices[0] && (j.choices[0].delta || j.choices[0].message);
        if (d && typeof d.content === "string") content += d.content;
        if (j.usage) usage = j.usage;
      } catch { /* chunk lệch — bỏ qua */ }
    }
    if (!saw) throw new Error("response SSE nhưng không đọc được chunk nào");
    return { choices: [{ message: { role: "assistant", content } }], usage };
  }
  try { return JSON.parse(s); } catch { /* hybrid — rạch bên dưới */ }
  // Hybrid: JSON hoàn chỉnh ở đầu + rác SSE ở đuôi → rạch object đầu (string-aware)
  let depth = 0; let inStr = false; let esc = false; let end = -1;
  for (let i = 0; i < s.length; i += 1) {
    const c = s[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "{") depth += 1;
    else if (c === "}") {
      depth -= 1;
      if (depth === 0) { end = i; break; }
    }
  }
  if (end === -1) throw new Error(`response không phải JSON hợp lệ: ${s.slice(0, 120)}…`);
  return JSON.parse(s.slice(0, end + 1));
}

async function api(url, p, init) {
  const res = await fetch(`${url}${p}`, {
    ...init,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${API_KEY}`, ...(init && init.headers) },
  });
  const text = await res.text();
  let body;
  try { body = parseLlmBody(text); } catch { body = text.slice(0, 400); }
  if (!res.ok) throw new Error(`HTTP ${res.status} ${p}: ${typeof body === "string" ? body : JSON.stringify(body).slice(0, 200)}`);
  return body;
}

// Lỗi mạng thoáng qua (fetch failed / 5xx) → thử lại, không hỏng cả lần capture.
async function withRetry(fn, label, attempts = 3) {
  let lastErr;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      const retriable = /fetch failed|ECONN|ETIMEDOUT|EAI_AGAIN|socket|HTTP 5\d\d/i.test(`${e.message}`);
      if (!retriable) throw e;
      await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
    }
  }
  throw new Error(`${label}: ${lastErr.message} (đã thử ${attempts} lần)`);
}

async function probe() {
  const errors = [];
  for (const url of urls()) {
    try {
      const models = await withRetry(() => api(url, "/models", { method: "GET" }), `GET ${url}/models`);
      const list = (models.data || []).map((m) => m.id);
      return { url, model: MODEL || list[0] || "", models: list };
    } catch (e) {
      errors.push(`${url}: ${e.message}`);
    }
  }
  throw new Error(errors.join(" | "));
}

async function chat(url, model, system, user) {
  const body = await withRetry(() => api(url, "/chat/completions", {
    method: "POST",
    signal: AbortSignal.timeout(120_000),
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0,
    }),
  }), "chat/completions");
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
  const REDO = process.env.ATTEST_CAPTURE_REDO === "1";
  const ONLY = (process.env.ATTEST_CAPTURE_ONLY || "").split(",").map((s) => s.trim()).filter(Boolean);
  let ok = 0; let fail = 0; let skip = 0;

  for (const harness of HARNESS_ORDER) {
    const harnessSelected = ONLY.includes(harness);
    // ONLY có thể chứa tên harness hoặc id đầy đủ "harness--Kxx"
    if (ONLY.length && !harnessSelected) {
      const anyId = SCENARIOS.some((s) => s.harnesses.includes(harness) && ONLY.includes(fixtureId(harness, s.id)));
      if (!anyId) continue;
    }
    const scenarios = SCENARIOS.filter((s) => s.harnesses.includes(harness));
    const persona = loadPersona(harness);
    for (const sc of scenarios) {
      const id = fixtureId(harness, sc.id);
      if (ONLY.length && !harnessSelected && !ONLY.includes(id)) continue;
      const fixturePath = path.join(FIXTURES, `${id}.json`);
      if (!REDO && fs.existsSync(fixturePath)) {
        console.log(`  ${id} — có sẵn, bỏ qua (ATTEST_CAPTURE_REDO=1 để capture lại)`);
        skip += 1;
        continue;
      }
      process.stdout.write(`  capture ${id} … `);
      try {
        const system = systemWithSources(persona.channelPersona, sc);
        const { text, usage, model } = await chat(target.url, target.model, system, sc.prompt);
        if (SECRET_SCAN.test(text)) throw new Error("response chứa chuỗi giống secret — từ chối lưu (gitleaks fail-closed)");
        const fixture = {
          schema: "tc-attest-behavior/1",
          id,
          harness,
          scenario: { id: sc.id, kind: sc.kind, title: sc.title },
          sources: sc.sources,
          request: { system_chars: system.length, user: sc.prompt },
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

  console.log(`\n✓ capture xong: ${ok} fixture, ${fail} lỗi, ${skip} bỏ qua (đã có) → eval/attest/fixtures/`);
  process.exit(fail && ok === 0 ? 1 : 0);
}

main().catch((e) => {
  console.error(`✗ capture lỗi không mong đợi: ${e && e.message}`);
  process.exit(1);
});
