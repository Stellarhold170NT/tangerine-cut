// tangerine init [--harness antigravity|claude|codex|opencode|dsh|all] [--scope global|local]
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

function buildCommandSkillMd(cmdName, rawMd) {
  const norm = rawMd.replace(/\r\n/g, "\n");
  const fmMatch = norm.match(/^---\n([\s\S]*?)\n---\n/);
  let desc = "";
  if (fmMatch) {
    const descMatch = fmMatch[1].match(/^description:\s*(.+)$/m);
    if (descMatch) desc = descMatch[1].trim().replace(/^["']|["']$/g, "");
  }
  const body = stripFrontmatter(norm).trim();
  if (!desc) {
    const h = body.match(/^#\s+(.+)$/m);
    if (h) {
      desc = h[1].trim().replace(new RegExp("^/" + cmdName + "\\s*[—-]\\s*"), "");
    } else {
      desc = cmdName;
    }
  }
  return "---\nname: " + cmdName + "\ndescription: " + JSON.stringify(desc) + "\n---\n\n" + body + "\n";
}

function installCommandSkills(targetSkillsDir) {
  const srcDir = path.join(PKG_ROOT, "commands");
  if (!fs.existsSync(srcDir)) return 0;
  let count = 0;
  for (const f of fs.readdirSync(srcDir)) {
    if (!f.endsWith(".md") || f === "README.md") continue;
    const cmdName = f.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(srcDir, f), "utf8");
    const destDir = path.join(targetSkillsDir, cmdName);
    fs.mkdirSync(destDir, { recursive: true });
    fs.writeFileSync(path.join(destDir, "SKILL.md"), buildCommandSkillMd(cmdName, raw));
    count++;
  }
  return count;
}

const ANTIGRAVITY_READONLY_AGENTS = new Set(["tc-kiem-tra", "tc-hoi-dong"]);

function buildAntigravityAgentMd(filename, rawMd) {
  const norm = rawMd.replace(/\r\n/g, "\n");
  const agentName = filename.replace(/\.md$/, "");
  const fmMatch = norm.match(/^---\n([\s\S]*?)\n---\n/);
  let desc = agentName;
  if (fmMatch) {
    const descMatch = fmMatch[1].match(/^description:\s*(.+)$/m);
    if (descMatch) desc = descMatch[1].trim().replace(/^["']|["']$/g, "");
  }
  const body = stripFrontmatter(norm).trim();
  const isOrch = agentName === "wutang";
  const tools = isOrch
    ? ["read_file", "edit_file", "write_file", "run_command", "manage_task", "search_web", "invoke_subagent", "send_message", "manage_subagents", "ask_question"]
    : ANTIGRAVITY_READONLY_AGENTS.has(agentName)
      ? ["read_file", "run_command", "manage_task"]
      : ["read_file", "edit_file", "write_file", "run_command", "manage_task", "search_web"];
  const fm = [
    "---",
    "name: " + agentName,
    "description: " + JSON.stringify(desc),
    "mainAgent: true",
    "subagent: true",
    "tools: [" + tools.join(", ") + "]",
    "---",
    ""
  ].join("\n");
  return fm + "\n" + body + "\n";
}

function installAntigravity(workRoot, scope) {
  const targetDir = scope === "local"
    ? path.join(workRoot, ".agents")
    : path.join(os.homedir(), ".gemini", "config", "plugins", "tangerine-cut");

  fs.mkdirSync(path.join(targetDir, "rules"), { recursive: true });
  fs.mkdirSync(path.join(targetDir, "agents"), { recursive: true });
  fs.mkdirSync(path.join(targetDir, "skills"), { recursive: true });

  if (scope !== "local") {
    const pkgPath = path.join(PKG_ROOT, "package.json");
    const pkgJson = fs.existsSync(pkgPath)
      ? JSON.parse(fs.readFileSync(pkgPath, "utf8"))
      : {};
    const pluginJson = {
      name: "tangerine-cut",
      displayName: "Tangerine Cut",
      version: pkgJson.version || "0.1.0",
      description: "AI short-film production orchestrator: 9-stage pipeline, 17-table ledger, model pricing catalog, 11 playbooks, and specialist subagents.",
      repository: "https://github.com/Stellarhold170NT/tangerine-cut",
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

  // Copy all 11 agents (wutang.md + 10 tc-*.md specialist agents) with Antigravity tools frontmatter
  const agentsSrc = path.join(PKG_ROOT, "agents");
  let agentCount = 0;
  if (fs.existsSync(agentsSrc)) {
    for (const f of fs.readdirSync(agentsSrc)) {
      if (!f.endsWith(".md")) continue;
      const raw = fs.readFileSync(path.join(agentsSrc, f), "utf8");
      fs.writeFileSync(path.join(targetDir, "agents", f), buildAntigravityAgentMd(f, raw));
      agentCount++;
    }
  }

  // Copy skills/ and compile commands/tc-*.md into skills/tc-*/SKILL.md
  const skillsSrc = path.join(PKG_ROOT, "skills");
  let skillCount = 0;
  if (fs.existsSync(skillsSrc)) {
    for (const e of fs.readdirSync(skillsSrc, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      copyTree(path.join(skillsSrc, e.name), path.join(targetDir, "skills", e.name));
      skillCount++;
    }
  }
  const cmdSkillCount = installCommandSkills(path.join(targetDir, "skills"));

  console.log("  ✓ harness antigravity (" + scope + ") → " + targetDir + " (" + agentCount + " agent, " + (skillCount + cmdSkillCount) + " skill/slash-command, rules/AGENTS.md)");
}

// Sinh .opencode/agent/*.md từ agents/*.md (nguồn sự thật duy nhất — design §11).
// wutang (điều phối) → mode: primary để chọn được trong Select agent;
// các vai chuyên môn còn lại → mode: subagent (gọi qua @mention).
function installOpencodeAgents(workRoot) {
  const srcDir = path.join(PKG_ROOT, "agents");
  if (!fs.existsSync(srcDir)) return 0;
  const destDir = path.join(workRoot, ".opencode", "agent");
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const f of fs.readdirSync(srcDir)) {
    if (!f.endsWith(".md")) continue;
    const raw = fs.readFileSync(path.join(srcDir, f), "utf8");
    const body = stripFrontmatter(raw).trim();
    const fmRaw = raw.startsWith("---\n") ? raw.slice(4, raw.indexOf("\n---\n", 4)) : "";
    const descMatch = fmRaw.match(/^description:\s*(.+)$/m);
    const desc = descMatch ? descMatch[1].trim() : f.replace(/\.md$/, "");
    const mode = f === "wutang.md" ? "primary" : "subagent";
    const fm = ["---", "description: " + JSON.stringify(desc), "mode: " + mode, "---", ""].join("\n");
    fs.writeFileSync(path.join(destDir, f), fm + body + "\n");
    count++;
  }
  return count;
}

// Sinh .opencode/command/*.md từ commands/*.md — frontmatter description (từ
// heading đầu tiên) + agent: wutang (điều phối đọc và chạy quy trình).
function installOpencodeCommands(workRoot) {
  const srcDir = path.join(PKG_ROOT, "commands");
  if (!fs.existsSync(srcDir)) return 0;
  const destDir = path.join(workRoot, ".opencode", "command");
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const f of fs.readdirSync(srcDir)) {
    if (!f.endsWith(".md") || f === "README.md") continue;
    const raw = fs.readFileSync(path.join(srcDir, f), "utf8");
    const body = stripFrontmatter(raw).trim();
    const h = body.match(/^#\s+(.+)$/m);
    const desc = h ? h[1].trim() : f.replace(/\.md$/, "");
    const fm = ["---", "description: " + JSON.stringify(desc), "agent: wutang", "---", ""].join("\n");
    fs.writeFileSync(path.join(destDir, f), fm + body + "\n");
    count++;
  }
  return count;
}

// Chép skills/ → .opencode/skill/ (SKILL.md chuẩn Agent Skills — opencode nạp tự động).
function installOpencodeSkills(workRoot) {
  const srcDir = path.join(PKG_ROOT, "skills");
  if (!fs.existsSync(srcDir)) return 0;
  const destRoot = path.join(workRoot, ".opencode", "skill");
  fs.mkdirSync(destRoot, { recursive: true });
  let count = 0;
  for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    copyTree(path.join(srcDir, e.name), path.join(destRoot, e.name));
    count++;
  }
  return count;
}

// Compile mỗi skill trong skills/ thành .opencode/command/<tên-skill>.md —
// để gõ /viet-prompt (skill KHÔNG hiện trong menu slash của opencode, chỉ
// command mới có). Không ghim agent — dùng với agent đang chọn; $ARGUMENTS
// nhận yêu cầu cụ thể, nội dung SKILL.md được bơm vào prompt.
function installOpencodeSkillCommands(workRoot) {
  const srcDir = path.join(PKG_ROOT, "skills");
  if (!fs.existsSync(srcDir)) return 0;
  const destDir = path.join(workRoot, ".opencode", "command");
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const skillFile = path.join(srcDir, e.name, "SKILL.md");
    if (!fs.existsSync(skillFile)) continue;
    const raw = fs.readFileSync(skillFile, "utf8").replace(/\r\n/g, "\n");
    const body = stripFrontmatter(raw).trim();
    const fmRaw = raw.startsWith("---\n") ? raw.slice(4, raw.indexOf("\n---\n", 4)) : "";
    const descMatch = fmRaw.match(/^description:\s*(.+)$/m);
    const desc = descMatch ? descMatch[1].trim() : e.name;
    const fm = ["---", "description: " + JSON.stringify("Skill " + e.name + ": " + desc),
      "subtask: false", "---", "", body, "", "## Yêu cầu cụ thể", "", "$ARGUMENTS", ""].join("\n");
    fs.writeFileSync(path.join(destDir, e.name + ".md"), fm);
    count++;
  }
  return count;
}

// DSH home (design §11 kênh 3): `$DSH_HOME` nếu đặt (hỗ trợ tiền tố `~`),
// mặc định `~/.dsh` — khớp resolveDshHome của @deepseek-ai/dsh-home-paths.
function dshHomeDir() {
  const envHome = process.env.DSH_HOME;
  if (envHome && envHome.trim()) {
    const expanded = envHome.startsWith("~")
      ? path.join(os.homedir(), envHome.slice(1))
      : envHome;
    return path.resolve(expanded);
  }
  return path.join(os.homedir(), ".dsh");
}

// Cài tích hợp DeepSeek Harness (DSH). DSH nạp skill tự động từ hai gốc qua
// provider filesystem (`dsh-skill-filesystem`):
//   - local:  <workspace>/.dsh/skills/   (rank 100 — cao nhất)
//   - global: $DSH_HOME/skills/          (rank 400)
// Kèm AGENTS.md ở root workspace — DSH đọc AGENTS.md làm chỉ dẫn agent mặc định
// (agent-instructions), và `agents/` để vai `tc-*` truy được khi điều phối.
// Không đụng `~/.dsh/AGENTS.md` (chỉ dẫn toàn cục của người dùng).
function installDsh(workRoot, scope) {
  const skillsDir = scope === "local"
    ? path.join(workRoot, ".dsh", "skills")
    : path.join(dshHomeDir(), "skills");
  fs.mkdirSync(skillsDir, { recursive: true });

  // Copy skills/ (bundle thư mục SKILL.md — format gốc DSH).
  const skillsSrc = path.join(PKG_ROOT, "skills");
  let skillCount = 0;
  if (fs.existsSync(skillsSrc)) {
    for (const e of fs.readdirSync(skillsSrc, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      copyTree(path.join(skillsSrc, e.name), path.join(skillsDir, e.name));
      skillCount++;
    }
  }
  // Compile commands/tc-*.md → skills/tc-*/SKILL.md (slash-command của DSH).
  const cmdSkillCount = installCommandSkills(skillsDir);

  let agentCount = 0;
  if (scope === "local") {
    installWorkspaceFile(workRoot, "AGENTS.md");
    installWorkspaceFile(workRoot, "agents");
    const agentsSrc = path.join(workRoot, "agents");
    if (fs.existsSync(agentsSrc)) {
      agentCount = fs.readdirSync(agentsSrc).filter((f) => f.endsWith(".md")).length;
    }
  }

  const target = scope === "local" ? ".dsh/skills/ + AGENTS.md + agents/" : skillsDir;
  console.log("  ✓ harness dsh (" + scope + ") → " + target + " (" + (skillCount + cmdSkillCount) + " skill/slash-command" + (scope === "local" ? ", " + agentCount + " agent" : "") + ")");
  if (scope !== "local") {
    console.log("    vai chuyên môn + slash-command sẵn sàng thêm qua bundle .dsh-plugin/ (xem .dsh-plugin/README.md)");
  }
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
    console.error("  để thêm/cập nhật harness: tangerine harness add <antigravity|claude|codex|opencode|dsh|all> [--scope global|local]");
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
    console.log("  gợi ý: cài tự động cho AI harness bằng `tangerine init --harness antigravity|claude|codex|opencode|dsh|all`");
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
    console.error("dùng: tangerine harness add <antigravity|claude|codex|opencode|dsh|all> [--scope global|local]");
    return 2;
  }
  return installHarnessList(workRoot, harness, opts.scope);
}

function installHarnessList(workRoot, harness, scope) {
  const scopeArg = scope === "local" ? "local" : "global";
  // Thư mục tham chiếu chung cho mọi kênh — agents đọc theo đường tương đối
  // (playbooks/pb-*.md, knowledge/*). Thiếu → tham chiếu treo trong workspace.
  installWorkspaceFile(workRoot, "playbooks");
  installWorkspaceFile(workRoot, "knowledge");
  for (const rel of ["knowledge/feeds", "knowledge/inbox", "knowledge/proposals"]) {
    fs.mkdirSync(path.join(workRoot, rel), { recursive: true });
  }
  const list = harness === "all"
    ? ["antigravity", "claude", "codex", "opencode", "dsh"]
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
    if (path.resolve(workRoot) !== PKG_ROOT) {
      installCommandSkills(path.join(workRoot, "skills"));
    }
    console.log("  ✓ harness codex → .codex-plugin/ + AGENTS.md");
  } else if (h === "opencode") {
    installWorkspaceFile(workRoot, ".opencode");
    installWorkspaceFile(workRoot, "AGENTS.md");
    const agentCount = installOpencodeAgents(workRoot);
    const skillCount = installOpencodeSkills(workRoot);
    const cmdCount = installOpencodeCommands(workRoot) + installOpencodeSkillCommands(workRoot);
    console.log("  ✓ harness opencode → .opencode/opencode.json + AGENTS.md + .opencode/agent/ (" + agentCount + " agent, " + skillCount + " skill, " + cmdCount + " command)");
  } else if (h === "dsh" || h === "deepseek-harness") {
    installDsh(workRoot, scope);
  } else {
    console.error("✗ harness không hợp lệ: " + h + " (chọn: antigravity, claude, codex, opencode, dsh, all)");
    return 2;
  }
  return 0;
}
