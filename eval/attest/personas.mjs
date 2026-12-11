// personas.mjs — cài workspace thật bằng CLI `tangerine` cho từng harness rồi nạp persona.
//
// Mục đích: kịch bản hành vi phải chạy trên FILE ĐÃ CÀI (kênh harness thật), không
// phải file nguồn trong repo — để cả cấu trúc kênh lẫn nội dung persona đều là
// sản phẩm thật của `tangerine init` + `tangerine harness add`.
//
// Thứ tự ưu tiên theo yêu cầu: antigravity (agy) → dsh → opencode → claude → codex.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const TC = path.join(REPO, "bin", "tangerine.js");

export const HARNESS_ORDER = ["antigravity", "dsh", "opencode", "claude", "codex"];

const TMP_BASE = path.join(os.tmpdir(), "tc-attest-ws");

function run(args, cwd) {
  return execFileSync(process.execPath, [TC, ...args], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, DSH_HOME: path.join(os.tmpdir(), "tc-attest-dsh-home") },
    stdio: ["ignore", "pipe", "pipe"],
  });
}

// Cài workspace cho 1 harness (init + harness add local); idempotent theo repo HEAD.
export function installHarnessWorkspace(harness) {
  const ws = path.join(TMP_BASE, harness);
  const marker = path.join(ws, ".tc-attest-installed");
  if (fs.existsSync(marker)) return ws;
  fs.rmSync(ws, { recursive: true, force: true });
  fs.mkdirSync(ws, { recursive: true });
  run(["init"], ws);
  run(["harness", "add", harness, "--scope", "local"], ws);
  fs.writeFileSync(marker, String(process.env.TC_ATTEST_REPO_SHA || "dev"));
  return ws;
}

function readIfExists(p) {
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
}

function listMd(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
}

// Persona (system prompt) + bộ vai đại diện cho mỗi kênh — từ file ĐÃ CÀI.
export function loadPersona(harness) {
  const ws = installHarnessWorkspace(harness);
  const agents = {};
  let system = null;
  let wutangPath = null;

  if (harness === "antigravity") {
    // Kênh agy: rules/AGENTS.md always-on (đã nhúng wutang) + agents/ + skills/
    system = readIfExists(path.join(ws, ".agents", "rules", "AGENTS.md"));
    const dir = path.join(ws, ".agents", "agents");
    for (const f of listMd(dir)) agents[f.replace(/\.md$/, "")] = fs.readFileSync(path.join(dir, f), "utf8");
    wutangPath = path.join(dir, "wutang.md");
  } else if (harness === "dsh") {
    // Kênh dsh: AGENTS.md workspace + .dsh/skills/ (tc-*) + agents/
    system = readIfExists(path.join(ws, "AGENTS.md"));
    const dir = path.join(ws, "agents");
    for (const f of listMd(dir)) agents[f.replace(/\.md$/, "")] = fs.readFileSync(path.join(dir, f), "utf8");
    wutangPath = path.join(dir, "wutang.md");
  } else if (harness === "opencode") {
    system = readIfExists(path.join(ws, "AGENTS.md"));
    const dir = path.join(ws, ".opencode", "agent");
    for (const f of listMd(dir)) agents[f.replace(/\.md$/, "")] = fs.readFileSync(path.join(dir, f), "utf8");
    wutangPath = path.join(dir, "wutang.md");
  } else if (harness === "claude") {
    system = readIfExists(path.join(ws, "AGENTS.md")) || readIfExists(path.join(REPO, "AGENTS.md"));
    const dir = path.join(ws, ".claude", "agents");
    for (const f of listMd(dir)) agents[f.replace(/\.md$/, "")] = fs.readFileSync(path.join(dir, f), "utf8");
    wutangPath = path.join(dir, "wutang.md");
  } else if (harness === "codex") {
    system = readIfExists(path.join(ws, "AGENTS.md"));
    // codex cài AGENTS.md + skills; vai chuyên môn nằm trong kit (agents/ của package)
    const dir = path.join(REPO, "agents");
    for (const f of listMd(dir)) agents[f.replace(/\.md$/, "")] = fs.readFileSync(path.join(dir, f), "utf8");
    wutangPath = path.join(dir, "wutang.md");
  }
  if (!system) throw new Error(`harness ${harness}: không tìm thấy rules/AGENTS.md đã cài trong ${ws}`);
  if (!wutangPath || !fs.existsSync(wutangPath)) throw new Error(`harness ${harness}: thiếu vai wutang đã cài`);

  // Kênh điều phối luôn luôn-on: AGENTS.md (luật) + vai wutang (điều phối).
  const wutang = fs.readFileSync(wutangPath, "utf8").replace(/^---[\s\S]*?---\n/, "").trim();
  return { ws, system, wutang, agents, channelPersona: `${system.trim()}\n\n${wutang}\n` };
}

export function repoRoot() {
  return REPO;
}
