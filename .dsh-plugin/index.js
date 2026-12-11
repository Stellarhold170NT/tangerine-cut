// .dsh-plugin/index.js — Cordis plugin cho DeepSeek Harness (DSH).
// Kênh 3 trong design §11: đăng ký kho năng lực tangerine-cut vào registry
// `ctx.skills` của DSH qua `registerProvider` (cùng cơ chế với
// @deepseek-ai/dsh-skill-badge). Không sửa dữ liệu runtime, không gọi API.
//
// Cấu trúc skill phục vụ (17 entry, tên khớp grammar kebab-case của DSH):
//   - skills/<tên>/SKILL.md     → skill nguyên bản (viet-prompt)
//   - commands/tc-*.md          → slash-command (tc-start, tc-episode, tc-shot, tc-review, tc-attest)
//   - agents/*.md               → vai chuyên môn (wutang + 10 vai tc-*)
// Frontmatter mỗi file phải có `name` + `description` (nguồn sự thật duy nhất).
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PLUGIN_ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(PLUGIN_ROOT, "..");

// Rank chuẩn cho provider đóng gói — khớp BUNDLED_SKILL_RANK của
// @deepseek-ai/dsh-skill (600): thấp hơn project-dsh (100) và user-dsh (400),
// nên skill cài cục bộ qua `tangerine harness add dsh` luôn thắng trùng tên.
const BUNDLED_SKILL_RANK = 600;
const PROVIDER_NAME = "tangerine-cut";

function parseFrontmatter(raw) {
  const norm = String(raw).replace(/\r\n/g, "\n");
  if (!norm.startsWith("---\n")) return { fm: {}, body: norm.trim() };
  const end = norm.indexOf("\n---\n", 4);
  const block = end === -1 ? norm.slice(4) : norm.slice(4, end);
  const body = end === -1 ? "" : norm.slice(end + 5);
  const fm = {};
  for (const line of block.split("\n")) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (m) fm[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return { fm, body: body.trim() };
}

async function safeRead(p) {
  try {
    return await readFile(p, "utf8");
  } catch {
    return null;
  }
}

// Gom danh sách {path, dir, name} từ một thư mục nguồn.
// kind="dir": mỗi thư mục con là một skill bundle (SKILL.md).
// kind="file": mỗi file .md là một skill lẻ.
async function collect(relDir, kind) {
  const root = path.join(REPO_ROOT, relDir);
  let entries;
  try {
    entries = await readdir(root, { withFileTypes: true });
  } catch {
    return [];
  }
  const found = [];
  for (const e of entries) {
    if (kind === "dir" && e.isDirectory()) {
      found.push({ path: path.join(root, e.name, "SKILL.md"), dir: path.join(root, e.name) });
    } else if (kind === "file" && e.isFile() && e.name.endsWith(".md") && e.name !== "README.md") {
      found.push({ path: path.join(root, e.name), dir: root });
    }
  }
  return found;
}

async function candidateFrom(entry, seen) {
  const raw = await safeRead(entry.path);
  if (raw === null) return null;
  const { fm } = parseFrontmatter(raw);
  const skillName = typeof fm.name === "string" && fm.name ? fm.name : null;
  const description = typeof fm.description === "string" && fm.description ? fm.description : null;
  if (!skillName || !description) return null;
  if (seen.has(skillName)) return null; // trùng tên → entry đầu tiên (skills > commands > agents) thắng
  seen.add(skillName);
  return {
    name: skillName,
    description,
    invocation: { modelInvocable: true, userInvocable: true },
    provider: PROVIDER_NAME,
    source: "bundled",
    rank: BUNDLED_SKILL_RANK,
    locator: entry.path,
    resourceBase: { kind: "directory", path: entry.dir }
  };
}

// Provider phục vụ 17 skill tangerine-cut từ chính kho repo này.
const provider = {
  name: PROVIDER_NAME,
  async list() {
    const seen = new Set();
    const entries = [
      ...(await collect("skills", "dir")),
      ...(await collect("commands", "file")),
      ...(await collect("agents", "file"))
    ];
    const candidates = [];
    for (const entry of entries) {
      const candidate = await candidateFrom(entry, seen);
      if (candidate) candidates.push(candidate);
    }
    return candidates;
  },
  async get(candidate) {
    const raw = await safeRead(candidate.locator);
    if (raw === null) return undefined; // file đã biến mất giữa list và get
    const { body } = parseFrontmatter(raw);
    return {
      name: candidate.name,
      description: candidate.description,
      invocation: candidate.invocation,
      provider: candidate.provider,
      source: candidate.source,
      resourceBase: candidate.resourceBase,
      path: candidate.locator,
      content: body
    };
  }
};

/** Tên plugin Cordis (nhãn chẩn đoán). */
const name = "tangerine-cut";

/** Service bắt buộc: registry skill của DSH. */
const inject = ["skills"];

/** Đăng ký provider `tangerine-cut` trên `ctx.skills`. */
function apply(ctx) {
  ctx.skills.registerProvider(() => provider);
}

export { apply, inject, name };
