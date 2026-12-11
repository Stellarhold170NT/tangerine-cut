// judge-proxy.mjs — proxy cục bộ cho lớp LLM judge (L6) của attest.
//
// Vấn đề: gateway OpenAI-compatible nội bộ trả body JSON sạch (hoặc hybrid
// JSON + rác SSE) nhưng header `content-type: text/event-stream` — OpenAI
// client của attest-engine parse theo SSE → verdict hỏng → `judge_malformed`.
// Ngoài ra engine đặt max_tokens nhỏ cho judge call; model reasoning
// (reasoning_content) đốt trọn quota trước khi verdict JSON kịp ra
// (finish_reason=length → judge_malformed).
//
// Proxy này đọc hết response upstream, tách JSON object đầu tiên (bracket-scan
// hiểu chuỗi), trả về `application/json`; đồng thời nới max_tokens cho judge
// call. Upstream KHÔNG hardcode ở đây (gitleaks chặn IP literal trong repo) —
// truyền bằng env khi chạy:
//   JUDGE_PROXY_UPSTREAM=https://<gateway-host>/<tùy-hệ> node eval/attest/judge-proxy.mjs
//   # mặc định: lấy ATTEST_JUDGE_BASE_URL hoặc OPENAI_BASE_URL từ môi trường
//   # cổng nghe: JUDGE_PROXY_PORT (mặc định 20129, chỉ nghe 127.0.0.1)
//
// Chạy judge suite với proxy:
//   ATTEST_JUDGE_PROVIDER=openai \
//   ATTEST_JUDGE_BASE_URL=http://127.0.0.1:20129/v1 \
//   ATTEST_JUDGE_API_KEY=<key> \
//   ATTEST_JUDGE_MODEL=<model-judge> \
//   node eval/attest/judge-proxy.mjs &   # rồi: npm run eval:attest
import http from "node:http";
import fs from "node:fs";

const upstreamBase =
  process.env.JUDGE_PROXY_UPSTREAM ||
  process.env.ATTEST_JUDGE_BASE_URL ||
  process.env.OPENAI_BASE_URL ||
  "";
const PORT = Number(process.env.JUDGE_PROXY_PORT || 20129);

if (!upstreamBase) {
  console.error("judge-proxy: thiếu upstream — đặt JUDGE_PROXY_UPSTREAM (hoặc ATTEST_JUDGE_BASE_URL) trong env");
  process.exit(2);
}
const UPSTREAM = upstreamBase.replace(/\/+$/, "");

// Tách JSON object ĐẦU TIÊN hoàn chỉnh khỏi text (an toàn với chuỗi chứa {}).
function firstJsonObject(text) {
  const start = text.indexOf("{");
  if (start === -1) return null;
  let depth = 0, inStr = false, esc = false;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) return text.slice(start, i + 1);
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const chunks = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => {
    let body = Buffer.concat(chunks);
    if (req.method === "POST" && req.url.includes("/chat/completions")) {
      try {
        const j = JSON.parse(body.toString("utf8"));
        const cap = Number(process.env.JUDGE_PROXY_MAX_TOKENS || 16000);
        if (!j.max_tokens || j.max_tokens < cap) j.max_tokens = cap;
        if (j.max_completion_tokens !== undefined) j.max_completion_tokens = cap;
        body = Buffer.from(JSON.stringify(j), "utf8");
      } catch {}
    }
    const headers = { ...req.headers, host: new URL(UPSTREAM).host };
    delete headers["content-length"];
    const up = http.request(UPSTREAM + req.url, { method: req.method, headers }, (ur) => {
      const rchunks = [];
      ur.on("data", (c) => rchunks.push(c));
      ur.on("end", () => {
        const raw = Buffer.concat(rchunks).toString("utf8");
        const ct = String(ur.headers["content-type"] || "");
        if (ct.includes("text/event-stream")) {
          const obj = firstJsonObject(raw);
          if (obj) {
            res.writeHead(ur.statusCode, { "content-type": "application/json" });
            res.end(obj);
            return;
          }
        }
        res.writeHead(ur.statusCode, { ...ur.headers });
        res.end(raw);
      });
    });
    up.on("error", (e) => {
      res.writeHead(502, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: { message: String((e && e.message) || e) } }));
    });
    if (body.length) up.write(body);
    up.end();
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`judge-proxy nghe 127.0.0.1:${PORT} → ${UPSTREAM}`);
});
