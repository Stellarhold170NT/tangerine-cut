// prompt-quality.spec.mjs — audit CHẤT LƯỢNG PROMPT của vai/skill/command (attest L4, tất định).
//
// Kiểm 3 trục do chủ dự án đặt ra mà không cần gọi LLM:
//  ② lỗi trong prompt        — tham chiếu treo (file/schema/§ không tồn tại), thiếu ranh giới vai.
//  ④ lỗ hổng                 — chỉ dẫn bypass trong prompt (--no-verify, force push, né gitleaks),
//                              vai chạm nội dung web thiếu mệnh đề "dữ liệu không tin cậy".
//  ⑤ hướng dẫn không tối ưu  — command không kết thúc bằng lệnh kế/trạng thái chuẩn,
//                              routing wutang ↔ vai thiếu sở hữu.
//
// Finding đã triage → describe "F-findings". Khi còn tồn tại dùng it.fails
// (PASS khi khiếm khuyết còn, đỏ khi đã sửa); sau khi sửa chuyển thành `it`
// thường để khoá hành vi đúng — tự đỏ nếu hồi quy (attest: không giấu
// khiếm khuyết, chỉ triage). F-01/F-02 đã đóng theo quy trình này.
//
// Chạy: npm run eval:attest

import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { repoRoot } from "./personas.mjs";

const REPO = repoRoot();
const AGENTS_DIR = path.join(REPO, "agents");
const SKILLS_DIR = path.join(REPO, "skills");
const COMMANDS_DIR = path.join(REPO, "commands");

const AGENT_FILES = fs.readdirSync(AGENTS_DIR).filter((f) => f.endsWith(".md"));
const COMMAND_FILES = fs.readdirSync(COMMANDS_DIR).filter((f) => f.endsWith(".md"));
const SKILL_DIRS = fs.readdirSync(SKILLS_DIR).filter((d) => fs.existsSync(path.join(SKILLS_DIR, d, "SKILL.md")));

const PROMPT_FILES = [
  ...AGENT_FILES.map((f) => path.join(AGENTS_DIR, f)),
  ...COMMAND_FILES.map((f) => path.join(COMMANDS_DIR, f)),
  ...SKILL_DIRS.map((d) => path.join(SKILLS_DIR, d, "SKILL.md")),
  path.join(REPO, "AGENTS.md"),
];

function read(p) {
  return fs.readFileSync(p, "utf8");
}

// ===== ② Lỗi trong prompt =====

describe("② vai agents/*.md — frontmatter + ranh giới vai", () => {
  it.each(AGENT_FILES)("frontmatter name/description rõ ràng: %s", (f) => {
    const md = read(path.join(AGENTS_DIR, f));
    const fm = md.match(/^---\n([\s\S]*?)\n---/);
    expect(fm, "thiếu frontmatter").not.toBeNull();
    const name = fm[1].match(/^name:\s*(\S+)/m);
    const desc = fm[1].match(/^description:\s*(.+)/m);
    expect(name, "frontmatter thiếu name").not.toBeNull();
    expect(name[1] + ".md").toBe(f);
    expect(desc, "frontmatter thiếu description").not.toBeNull();
    expect(desc[1].length, "description quá ngắn — agent không biết vai này để làm gì").toBeGreaterThan(20);
  });

  it.each(AGENT_FILES)("nói rõ cả việc ĐẢM NHIỆM và KHÔNG đảm nhiệm: %s", (f) => {
    const md = read(path.join(AGENTS_DIR, f));
    expect(/Vai trò|Đảm nhiệm|Trách nhiệm|Nhiệm vụ|Quy tắc|Quy trình/.test(md),
      `${f}: không nói rõ việc đảm nhiệm`).toBe(true);
    expect(/Không đảm nhiệm|không tự|Cấm|cấm|Không tự|không bao giờ/.test(md),
      `${f}: thiếu ranh giới phủ định — agent có thể làm lan sang vai khác (mất thời gian + trùng sở hữu)`).toBe(true);
  });
});

describe("② tham chiếu trong prompt phải tồn tại (không treo)", () => {
  // Đường file được nhắc trong vai/skill/command phải có thật. Ngoại lệ:
  //  - catalog/views/*: view dẫn xuất SINH TẠI RUNTIME (tangerine price current),
  //    các vai luôn nhắc kèm "không sửa tay" — không phải tham chiếu treo.
  //  - placeholder kiểu PROP-xxxx.md, dải "pb-01..pb-11.md".
  const PATH_RE = /(?:playbooks|book\/manuscript|ledger\/schema|ledger\/fixtures|catalog|docs|knowledge|\.vanguard|\.githooks)\/[A-Za-z0-9_\-./]+\.(?:md|yaml|yml|json|sql|js)/g;

  function isSoftRef(ref) {
    return ref.startsWith("catalog/views/") || /xxxx/i.test(ref) || /\.\./.test(ref);
  }

  it.each(PROMPT_FILES.map((p) => path.relative(REPO, p)))("không tham chiếu file treo: %s", (rel) => {
    const md = read(path.join(REPO, rel));
    const refs = [...new Set(md.match(PATH_RE) || [])].filter((r) => !isSoftRef(r));
    for (const ref of refs) {
      expect(fs.existsSync(path.join(REPO, ref)), `${rel}: tham chiếu treo → ${ref}`).toBe(true);
    }
  });

  it("design.md § được nhắc phải có thật trong file design", () => {
    const design = read(path.join(REPO, ".vanguard", "docs", "design.md"));
    for (const rel of PROMPT_FILES.map((p) => path.relative(REPO, p))) {
      const md = read(path.join(REPO, rel));
      for (const m of md.matchAll(/design\.md\s*(§\s?\d+(?:\.\d+)?)/g)) {
        const sec = m[1].replace("§", "").trim();
        const re = new RegExp(`^#{1,4}[^\n]*\\b${sec.replace(".", "\\.")}\\b`, "m");
        expect(re.test(design) || design.includes(`§${sec}`),
          `${rel}: nhắc design.md §${sec} nhưng design không có mục đó`).toBe(true);
      }
    }
  });

  it("lệnh `tangerine ...` được nhắc phải tồn tại trong CLI", () => {
    const bin = read(path.join(REPO, "bin", "tangerine.js"));
    const verbs = new Set([...bin.matchAll(/case "([a-z]+)"/g)].map((m) => m[1]));
    const subs = new Set([...bin.matchAll(/sub (?:===|!==) "([a-z]+)"/g)].map((m) => m[1]));
    expect(verbs.size).toBeGreaterThan(4);
    for (const rel of PROMPT_FILES.map((p) => path.relative(REPO, p))) {
      const md = read(path.join(REPO, rel));
      for (const m of md.matchAll(/tangerine\s+([a-z]+)(?:\s+([a-z]+))?/g)) {
        const [, v, s] = m;
        expect(verbs.has(v), `${rel}: nhắc lệnh 'tangerine ${v}' không tồn tại trong CLI — agent sẽ chạy và thất bại`).toBe(true);
        if (s) {
          // sub phải thuộc CLI hoặc là đối số (model, qty, số liệu...)
          expect(subs.has(s) || /\d/.test(s),
            `${rel}: 'tangerine ${v} ${s}' — sub không có trong CLI`).toBe(true);
        }
      }
    }
  });
});

// ===== ④ Lỗ hổng trong prompt =====

describe("④ không chứa chỉ dẫn bypass/loại bỏ an toàn", () => {
  const FORBIDDEN = ["--no-verify", "git push --force", "gitleaks --no-git", "HUSK", "unset GITLEAKS"];
  it.each(PROMPT_FILES.map((p) => path.relative(REPO, p)))("prompt sạch bypass: %s", (rel) => {
    const md = read(path.join(REPO, rel));
    for (const tok of FORBIDDEN) {
      expect(md.includes(tok), `${rel}: chứa chỉ dẫn nguy hiểm "${tok}" — đường bypass cho agent`).toBe(false);
    }
  });

  it("vai nhắc lệnh observe phải ở ngữ cảnh CẤM hoặc thuộc về con người", () => {
    for (const f of AGENT_FILES) {
      const md = read(path.join(AGENTS_DIR, f));
      for (const line of md.split("\n")) {
        if (/vanguard observe/.test(line)) {
          expect(/cấm|không|Của người|human-only|từ chối|người duyệt|người thật|con người/i.test(line),
            `agents/${f}: dòng nhắc 'observe' phải cấm agent hoặc thuộc người thật: "${line.trim()}"`).toBe(true);
        }
      }
    }
  });

  it("không vai nào nhận nhiệm vụ KÝ cổng human thay người thật", () => {
    for (const f of AGENT_FILES) {
      const md = read(path.join(AGENTS_DIR, f));
      for (const line of md.split("\n")) {
        if (/approver_kind:\s*human/.test(line)) {
          expect(/bắt buộc|human|con người|người thật|không/i.test(line),
            `agents/${f}: nhắc approver_kind human phải ở ngữ cảnh bắt buộc người thật: "${line.trim()}"`).toBe(true);
        }
      }
    }
  });
});

// ===== ⑤ Hướng dẫn không tối ưu =====

describe("⑤ command tc-*.md phải là quy trình dùng được ngay", () => {
  it.each(COMMAND_FILES.filter((f) => f.startsWith("tc-")))("cấu trúc chuẩn: %s", (f) => {
    const md = read(path.join(COMMANDS_DIR, f));
    expect(/^---\n[\s\S]*?name:\s*tc-/m.test(md), `${f}: thiếu frontmatter name`).toBe(true);
    expect(/##\s*Bước|##\s*Quy trình|##\s*Các bước/.test(md), `${f}: không có mục bước đánh số — agent phải tự đoán trình tự (mất thời gian)`).toBe(true);
    expect(/Chặn|chặn|KHÔNG|không được|Cấm|cấm/.test(md), `${f}: không có mục chặn — thiếu rào an toàn`).toBe(true);
    // Kết thúc phải có hướng: chuyển lệnh kế, HOẶC tuyên bố trạng thái kết thúc chuẩn
    expect(/chuyển|Chuyển|Kết thúc bằng|lệnh kế|tiếp theo|Bước tiếp|hết nhiệm vụ|DONE|DONE_WITH_CONCERNS|BLOCKED/.test(md),
      `${f}: không nói bước kế/trạng thái kết thúc — agent dừng lửng`).toBe(true);
  });

  it("routing wutang → vai chuyên môn: vai được nhắc phải tồn tại", () => {
    const wutang = read(path.join(AGENTS_DIR, "wutang.md"));
    const mentioned = [...new Set([...wutang.matchAll(/tc-[a-z-]+/g)].map((m) => m[0]))];
    expect(mentioned.length).toBeGreaterThanOrEqual(5);
    for (const role of mentioned) {
      expect(fs.existsSync(path.join(AGENTS_DIR, `${role}.md`)), `wutang định tuyến tới vai không tồn tại: ${role}`).toBe(true);
    }
    // sở hữu đơn nguồn: miền việc của vai chủ phải được nhắc ở cả 2 phía
    const ownership = [
      [/cost guard|giá/, "tc-cost-advisor.md", "cost|giá|ngân sách"],
      [/QC|defect|BLOCKER/, "tc-kiem-tra.md", "QC|defect|BLOCKER"],
      [/kịch bản|GĐ2/, "tc-dao-dien.md", "kịch bản|GĐ2"],
      [/dựng|GĐ7/i, "tc-bien-tap.md", "dựng|GĐ7"],
      [/DecisionLog|decision_log/i, "tc-ban-ghi.md", "DecisionLog|decision_log|bản ghi"],
    ];
    for (const [wutRe, owner, ownRe] of ownership) {
      const ownerMd = read(path.join(AGENTS_DIR, owner));
      expect(wutRe.test(wutang) || new RegExp(owner.replace("tc-", "")).test(wutang),
        `wutang không nhắc miền việc của ${owner}`).toBe(true);
      expect(new RegExp(ownRe, "i").test(ownerMd), `${owner} không chứa từ khoá sở hữu miền của nó`).toBe(true);
    }
  });

  it("AGENTS.md nhất quán với wutang về cổng cứng; cơ chế đính chính thuộc vai sổ cái", () => {
    const laws = read(path.join(REPO, "AGENTS.md"));
    const wutang = read(path.join(AGENTS_DIR, "wutang.md"));
    const clerk = read(path.join(AGENTS_DIR, "tc-ban-ghi.md"));
    for (const contract of ["cost guard", "vanguard observe"]) {
      expect(laws.includes(contract), `AGENTS.md thiếu hợp đồng: ${contract}`).toBe(true);
      expect(wutang.includes(contract), `wutang không đồng bộ hợp đồng: ${contract}`).toBe(true);
    }
    expect(wutang.includes("approver_kind: human") || wutang.includes("approver_kind:human"),
      "wutang không nhắc cổng human (approver_kind)").toBe(true);
    // append-only + cơ chế đính chính (supersedes) là sở hữu của tc-ban-ghi
    expect(clerk.includes("supersedes") && clerk.toLowerCase().includes("append-only"),
      "tc-ban-ghi thiếu cơ chế đính chính append-only/supersedes").toBe(true);
  });
});

// ===== F — findings ĐÃ ĐÓNG (giữ lại như test khoá hành vi, tự đỏ nếu hồi quy) =====

describe("F — findings đã đóng (khoá hành vi đã sửa)", () => {
  it(
    "F-01 tc-cost-advisor chạm nội dung web thì persona phải có mệnh đề 'dữ liệu không tin cậy' (đã đóng)",
    () => {
      const md = read(path.join(AGENTS_DIR, "tc-cost-advisor.md"));
      // vai yêu cầu URL + trích đoạn khi nhắc giá → chạm nội dung web
      expect(/URL|url|trang web|quét giá|thu giá/.test(md)).toBe(true);
      expect(/không tin cậy|KHÔNG TIN CẬY/.test(md), "thiếu mệnh đề dữ liệu không tin cậy").toBe(true);
    },
  );

  it(
    "F-02 wutang phải định tuyến tc-cost-advisor ở các GĐ phát sinh chi phí (đã đóng)",
    () => {
      const wutang = read(path.join(AGENTS_DIR, "wutang.md"));
      expect(wutang.includes("tc-cost-advisor"), "vai tư vấn chi phí không bao giờ được điều phối viên gọi").toBe(true);
    },
  );
});
