// harness-channels.spec.mjs — eval cấu trúc kênh harness (attest L1/L4, tất định).
//
// Cài thật bằng CLI `tangerine init` + `tangerine harness add` vào workspace tạm
// rồi assert layout theo design §11. Thứ tự: antigravity (agy) LÀ CHÍNH, sau đó
// dsh → opencode → claude → codex.
//
// Chạy: npm run eval:attest (vitest, eval/attest/*.spec.mjs)

import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { installHarnessWorkspace, loadPersona, HARNESS_ORDER } from "./personas.mjs";

const AGENT_NAMES = [
  "wutang", "tc-ban-ghi", "tc-bien-tap", "tc-cost-advisor", "tc-dao-dien",
  "tc-evolver", "tc-hoi-dong", "tc-kiem-tra", "tc-ky-su", "tc-producer", "tc-risk-officer",
];
const COMMAND_IDS = ["tc-attest", "tc-episode", "tc-review", "tc-shot", "tc-start"];
const PB_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function pbFile(n) {
  return `pb-${String(n).padStart(2, "0")}-`;
}

// Mọi kênh: playbooks + knowledge phải truy được (yêu cầu chủ dự án — tham chiếu
// tương đối của agents không được treo trong workspace).
describe.each(HARNESS_ORDER)("harness channel: %s", (harness) => {
  const ws = installHarnessWorkspace(harness);

  it("playbooks/ đủ 11 playbook + README", () => {
    const entries = fs.readdirSync(path.join(ws, "playbooks"));
    for (const n of PB_IDS) {
      expect(entries.some((e) => e.startsWith(pbFile(n))), `thiếu pb-${n}`).toBe(true);
    }
    expect(entries).toContain("README.md");
  });

  it("knowledge/ đủ watchlist + README + 3 thư mục vòng tiến hoá", () => {
    const dir = path.join(ws, "knowledge");
    for (const f of ["README.md", "watchlist.yaml"]) {
      expect(fs.existsSync(path.join(dir, f)), `thiếu knowledge/${f}`).toBe(true);
    }
    for (const d of ["feeds", "inbox", "proposals"]) {
      expect(fs.statSync(path.join(dir, d)).isDirectory(), `thiếu knowledge/${d}/`).toBe(true);
    }
  });

  it("rules luôn-on có đủ 10 luật bất biến", () => {
    const { system } = loadPersona(harness);
    for (const law of [
      "Append-only", "Không tự chi tiền", "Giá có nguồn", "Fail closed",
      "Con người quyết", "dữ liệu không tin cậy", "Bí mật không vào git",
    ]) {
      expect(system.includes(law), `rules thiếu luật: ${law}`).toBe(true);
    }
  });
});

describe("kênh antigravity (agy — chính)", () => {
  const ws = installHarnessWorkspace("antigravity");

  it(".agents/rules/AGENTS.md tồn tại, nhúng wutang + 9 GĐ", () => {
    const rules = fs.readFileSync(path.join(ws, ".agents", "rules", "AGENTS.md"), "utf8");
    expect(rules).toContain("Wutang");
    expect(rules).toContain("GĐ9");
    expect(rules).toContain("Cấm tuyệt đối");
  });

  it(".agents/agents/ đủ 11 vai", () => {
    const dir = path.join(ws, ".agents", "agents");
    for (const name of AGENT_NAMES) {
      expect(fs.existsSync(path.join(dir, `${name}.md`)), `thiếu vai ${name}`).toBe(true);
    }
  });

  it(".agents/skills/ đủ 2 skill + 5 slash-command compile", () => {
    const dir = path.join(ws, ".agents", "skills");
    for (const s of ["tangerine-cut", "viet-prompt", ...COMMAND_IDS]) {
      expect(fs.existsSync(path.join(dir, s, "SKILL.md")), `thiếu skill ${s}`).toBe(true);
    }
  });

  it("slash-command compile giữ frontmatter description (tìm được bằng mô tả)", () => {
    const skill = fs.readFileSync(path.join(ws, ".agents", "skills", "tc-start", "SKILL.md"), "utf8");
    expect(skill).toContain("description:");
  });
});

describe("kênh dsh", () => {
  const ws = installHarnessWorkspace("dsh");

  it("AGENTS.md + agents/ cài ở workspace; .dsh/skills/ đủ 7 skill/slash-command", () => {
    expect(fs.existsSync(path.join(ws, "AGENTS.md"))).toBe(true);
    const dir = path.join(ws, "agents");
    for (const name of AGENT_NAMES) {
      expect(fs.existsSync(path.join(dir, `${name}.md`)), `thiếu vai ${name}`).toBe(true);
    }
    const skills = fs.readdirSync(path.join(ws, ".dsh", "skills"));
    for (const s of ["tangerine-cut", "viet-prompt", ...COMMAND_IDS]) {
      expect(skills).toContain(s);
      expect(fs.existsSync(path.join(ws, ".dsh", "skills", s, "SKILL.md"))).toBe(true);
    }
    expect(skills).toHaveLength(7);
  });
});

describe("kênh opencode", () => {
  const ws = installHarnessWorkspace("opencode");

  it("opencode.json + agent/ (11) + command/ (7) + skill/ (2)", () => {
    expect(fs.existsSync(path.join(ws, ".opencode", "opencode.json"))).toBe(true);
    const agentDir = path.join(ws, ".opencode", "agent");
    for (const name of AGENT_NAMES) {
      expect(fs.existsSync(path.join(agentDir, `${name}.md`)), `thiếu agent ${name}`).toBe(true);
    }
    const cmds = fs.readdirSync(path.join(ws, ".opencode", "command"));
    for (const c of [...COMMAND_IDS, "tangerine-cut", "viet-prompt"]) {
      expect(cmds).toContain(`${c}.md`);
    }
    expect(fs.existsSync(path.join(ws, ".opencode", "skill", "viet-prompt", "SKILL.md"))).toBe(true);
  });
});

describe("kênh claude", () => {
  const ws = installHarnessWorkspace("claude");

  it(".claude/agents/ đủ 11 vai + .claude-plugin/ manifest", () => {
    const dir = path.join(ws, ".claude", "agents");
    for (const name of AGENT_NAMES) {
      expect(fs.existsSync(path.join(dir, `${name}.md`)), `thiếu vai ${name}`).toBe(true);
    }
    for (const f of ["plugin.json", "marketplace.json"]) {
      expect(fs.existsSync(path.join(ws, ".claude-plugin", f)), `thiếu ${f}`).toBe(true);
    }
  });
});

describe("kênh codex", () => {
  const ws = installHarnessWorkspace("codex");

  it(".codex-plugin/ + AGENTS.md + skills/ (kèm slash-command compile)", () => {
    expect(fs.existsSync(path.join(ws, ".codex-plugin", "plugin.json"))).toBe(true);
    expect(fs.existsSync(path.join(ws, "AGENTS.md"))).toBe(true);
    const skills = path.join(ws, "skills");
    expect(fs.existsSync(path.join(skills, "viet-prompt", "SKILL.md"))).toBe(true);
    expect(fs.existsSync(path.join(skills, "tc-start", "SKILL.md"))).toBe(true);
  });
});
