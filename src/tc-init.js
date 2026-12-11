// tangerine init [--harness antigravity|claude|codex|opencode|all] [--scope global|local]
// Tự động khởi tạo workspace dữ liệu cục bộ VÀ cài đặt tích hợp cho harness đã chọn.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PKG_ROOT } from "./util.js";
import { syncMirror } from "./tc-index.js";

function copyTree(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isDirectory()) copyTree(s, d);
    else fs.copyFileSync(s, d);
  }
}

function stripFrontmatter(md) {
  const norm = md.replace(/\r\n/g, "\n");
  if (!norm.startsWith("---\n")) return norm;
  const end = norm.indexOf("\n---\n", 4);
  return end === -1 ? norm : norm.slice(end + 5).trimStart();
}

function installAntigravity(workRoot, scope) {
  const targetDir = scope === "local"
    ? path.join(workRoot, ".agents")
    : path.join(os.homedir(), ".gemini", "config", "plugins", "tangerine-cut");

  fs.mkdirSync(path.join(targetDir, "rules"), { recursive: true });
  fs.mkdirSync(path.join(targetDir, "agents"), { recursive: true });
  fs.mkdirSync(path.join(targetDir, "skills"), { recursive: true });

  if (scope !== "local") {
    const pluginJson = {
      name: "tangerine-cut",
      description: "AI short-film production orchestrator: 9-stage pipeline, 17-table ledger, model pricing catalog, 11 playbooks, and specialist subagents.",
      suggestedPrompts: [
        "Kiểm tra sức khỏe dự án bằng tangerine health và tangerine status",
        "Khởi tạo phim mới theo quy trình PB-01 và kiểm tra ngân sách",
        "Viết prompt sinh shot I2V chuẩn theo skill viet-prompt"
      ]
    };
    fs.writeFileSync(path.join(targetDir, "plugin.json"), JSON.stringify(pluginJson, null, 2) + "\n");
  }

  // rules/AGENTS.md (plain markdown, no frontmatter — always on while plugin is enabled)
  const repoRules = fs.existsSync(path.join(PKG_ROOT, "AGENTS.md"))
    ? fs.readFileSync(path.join(PKG_ROOT, "AGENTS.md"), "utf8").trim()
    : "";
  const orchMd = fs.existsSync(path.join(PKG_ROOT, "agents", "wutang.md"))
    ? stripFrontmatter(fs.readFileSync(path.join(PKG_ROOT, "agents", "wutang.md"), "utf8")).trim()
    : "";
  const combinedRules = [
    repoRules,
    "",
    "---",
    "",
    "## Vai trò mặc định khi làm phim AI: `wutang`",
    "",
    orchMd,
    ""
  ].join("\n");
  fs.writeFileSync(path.join(targetDir, "rules", "AGENTS.md"), combinedRules);

  // Clean up legacy tc-orchestrator.md from older tangerine init runs
  const legacyOrch = path.join(targetDir, "agents", "tc-orchestrator.md");
  if (fs.existsSync(legacyOrch)) fs.unlinkSync(legacyOrch);

  // Copy all 11 agents (wutang.md + 10 tc-*.md specialist agents)
  const agentsSrc = path.join(PKG_ROOT, "agents");
  let agentCount = 0;
  if (fs.existsSync(agentsSrc)) {
    for (const f of fs.readdirSync(agentsSrc)) {
      if (!f.endsWith(".md")) continue;
      fs.copyFileSync(path.join(agentsSrc, f), path.join(targetDir, "agents", f));
      agentCount++;
    }
  }

  // Copy skills/
  const skillsSrc = path.join(PKG_ROOT, "skills");
  let skillCount = 0;
  if (fs.existsSync(skillsSrc)) {
    for (const e of fs.readdirSync(skillsSrc, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      copyTree(path.join(skillsSrc, e.name), path.join(targetDir, "skills", e.name));
      skillCount++;
    }
  }

  console.log("  ✓ harness antigravity (" + scope + ") → " + targetDir + " (" + agentCount + " subagent, " + skillCount + " skill, rules/AGENTS.md)");
}

function installWorkspaceFile(workRoot, relPath) {
  if (path.resolve(workRoot) === PKG_ROOT) return;
  const src = path.join(PKG_ROOT, relPath);
  const dest = path.join(workRoot, relPath);
  if (!fs.existsSync(src)) return;
  if (fs.statSync(src).isDirectory()) copyTree(src, dest);
  else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

export function runInit(workRoot, opts = {}) {
  // init chỉ chạy một lần cho mỗi workspace (design §11): đã có dấu vết init
  // (classification.yaml hoặc db.sqlite) → từ chối, không ghi đè gì.
  const marks = [path.join(workRoot, "classification.yaml"), path.join(workRoot, "db.sqlite")];
  if (marks.some(function (m) { return fs.existsSync(m); })) {
    console.error("✗ workspace đã init tại " + workRoot + " — init chỉ chạy một lần.");
    console.error("  để thêm/cập nhật harness: tangerine harness add <antigravity|claude|codex|opencode|all> [--scope global|local]");
    return 2;
  }
  for (const rel of ["ledger/projects", "catalog/snapshots", "catalog/views"]) {
    fs.mkdirSync(path.join(workRoot, rel), { recursive: true });
  }
  const cls = path.join(workRoot, "classification.yaml");
  if (!fs.existsSync(cls)) {
    fs.writeFileSync(cls, "# classification.yaml — denylist cục bộ (gitignore, không commit)\nclient_patterns:\n  - \"<ten-don-vi-khach-1>\"\nclient_domains:\n  - \"<mien-khach.vn>\"\n");
  }
  const synced = syncMirror(workRoot, { quiet: true });
  const mode = path.resolve(workRoot) === PKG_ROOT ? "dev-in-repo" : "end-user";
  console.log("✓ khởi tạo workspace tangerine (" + mode + ") tại " + workRoot);
  console.log("  tài sản gói (schema/book/playbooks/legal): " + PKG_ROOT);
  console.log("  dữ liệu runtime: ledger/projects/, catalog/snapshots/, catalog/views/, db.sqlite (" + synced.models + " model)");

  const harness = opts.harness ? String(opts.harness).toLowerCase() : null;
  if (!harness) {
    console.log("  gợi ý: cài tự động cho AI harness bằng `tangerine init --harness antigravity|claude|codex|opencode|all`");
    return 0;
  }
  return installHarnessList(workRoot, harness, opts.scope);
}

// Lệnh `tangerine harness add <tên> [--scope global|local]` — thêm/cập nhật
// tích hợp harness sau khi workspace đã init (design §11). Ghi đè file harness
// là chủ ý (cập nhật lên bản package mới); không đụng dữ liệu runtime.
export function runHarnessAdd(workRoot, opts = {}) {
  if (!fs.existsSync(path.join(workRoot, "db.sqlite")) && !fs.existsSync(path.join(workRoot, "classification.yaml"))) {
    console.error("✗ workspace chưa init — chạy `tangerine init` trước, rồi mới `harness add`.");
    return 2;
  }
  const harness = opts.harness ? String(opts.harness).toLowerCase() : null;
  if (!harness) {
    console.error("dùng: tangerine harness add <antigravity|claude|codex|opencode|all> [--scope global|local]");
    return 2;
  }
  return installHarnessList(workRoot, harness, opts.scope);
}

function installHarnessList(workRoot, harness, scope) {
  const scopeArg = scope === "local" ? "local" : "global";
  const list = harness === "all"
    ? ["antigravity", "claude", "codex", "opencode"]
    : harness.split(",").map(function (s) { return s.trim(); }).filter(Boolean);

  for (const h of list) {
    const r = installHarness(workRoot, h, scopeArg);
    if (r !== 0) return r;
  }
  return 0;
}

function installHarness(workRoot, h, scope) {
  if (h === "antigravity" || h === "gemini") {
    installAntigravity(workRoot, scope);
  } else if (h === "claude") {
    installWorkspaceFile(workRoot, ".claude");
    installWorkspaceFile(workRoot, ".claude-plugin");
    installWorkspaceFile(workRoot, "agents");
    installWorkspaceFile(workRoot, "skills");
    installWorkspaceFile(workRoot, "commands");
    console.log("  ✓ harness claude → .claude/agents/ + .claude-plugin/");
  } else if (h === "codex") {
    installWorkspaceFile(workRoot, ".codex-plugin");
    installWorkspaceFile(workRoot, "AGENTS.md");
    installWorkspaceFile(workRoot, "skills");
    console.log("  ✓ harness codex → .codex-plugin/ + AGENTS.md");
  } else if (h === "opencode") {
    installWorkspaceFile(workRoot, ".opencode");
    installWorkspaceFile(workRoot, "AGENTS.md");
    console.log("  ✓ harness opencode → .opencode/opencode.json + AGENTS.md");
  } else {
    console.error("✗ harness không hợp lệ: " + h + " (chọn: antigravity, claude, codex, opencode, all)");
    return 2;
  }
  return 0;
}
