// test/dsh-plugin.test.js — kiểm tra bundle .dsh-plugin (kênh 3, design §11):
// plugin Cordis phải đăng ký provider `tangerine-cut` lên ctx.skills với đủ
// skill/lệnh/vai đang có trong repo (2 skill + 5 slash-command + 11 vai = 18
// tại thời điểm viết), tên khớp grammar DSH, rank bundled và body đã bỏ
// frontmatter. Danh sách EXPECTED là tập con bắt buộc — repo thêm asset mới
// thì tổng số tăng, test không phá vỡ.
import test from "node:test";
import assert from "node:assert";
import * as plugin from "../.dsh-plugin/index.js";

const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/; // grammar @deepseek-ai/dsh-skill
const EXPECTED = [
  "tangerine-cut", "viet-prompt",
  "tc-start", "tc-episode", "tc-shot", "tc-review", "tc-attest",
  "wutang",
  "tc-ban-ghi", "tc-bien-tap", "tc-cost-advisor", "tc-dao-dien", "tc-evolver",
  "tc-hoi-dong", "tc-kiem-tra", "tc-ky-su", "tc-producer", "tc-risk-officer"
];
const MIN_COUNT = 18; // 2 skill + 5 lệnh + 11 vai — sàn tối thiểu hiện tại

test("plugin export đúng shape Cordis (name, inject, apply)", () => {
  assert.equal(plugin.name, "tangerine-cut");
  assert.deepEqual(plugin.inject, ["skills"]);
  assert.equal(typeof plugin.apply, "function");
});

test("apply(ctx) đăng ký provider tangerine-cut với đủ skill/lệnh/vai", async () => {
  let registered = null;
  const ctx = { skills: { registerProvider: (factory) => { registered = factory(); } } };
  plugin.apply(ctx);
  assert.ok(registered, "registerProvider phải nhận một factory trả về provider");
  assert.equal(registered.name, "tangerine-cut");

  const candidates = await registered.list();
  const names = candidates.map((c) => c.name);
  assert.ok(names.length >= MIN_COUNT, "phải có tối thiểu " + MIN_COUNT + " candidate, thấy " + names.length);
  for (const expected of EXPECTED) {
    assert.ok(names.includes(expected), "thiếu skill " + expected);
  }
  assert.equal(new Set(names).size, names.length, "tên skill không được trùng");
  for (const c of candidates) {
    assert.match(c.name, SKILL_NAME, "tên " + c.name + " vi phạm grammar skill DSH");
    assert.equal(c.source, "bundled");
    assert.equal(c.rank, 600, "rank phải là BUNDLED_SKILL_RANK=600 (thua project-dsh)");
    assert.deepEqual(c.invocation, { modelInvocable: true, userInvocable: true });
    assert.equal(c.provider, "tangerine-cut");
    assert.ok(c.description && c.description.length > 0, c.name + " thiếu description");
    assert.ok(c.locator, c.name + " thiếu locator");
    assert.equal(c.resourceBase.kind, "directory");
  }
});

test("get(candidate) trả body không frontmatter, giữ name/description", async () => {
  let registered = null;
  plugin.apply({ skills: { registerProvider: (factory) => { registered = factory(); } } });
  const candidates = await registered.list();

  for (const pick of ["tc-start", "wutang", "viet-prompt"]) {
    const candidate = candidates.find((c) => c.name === pick);
    assert.ok(candidate, "không tìm thấy " + pick);
    const skill = await registered.get(candidate);
    assert.ok(skill, "get(" + pick + ") phải trả định nghĩa");
    assert.equal(skill.name, candidate.name);
    assert.equal(skill.description, candidate.description);
    assert.ok(skill.content.length > 100, pick + " body quá ngắn");
    assert.ok(!skill.content.startsWith("---"), pick + " body còn frontmatter");
    assert.ok(skill.content.includes("##") || skill.content.includes("#"), pick + " body thiếu markdown heading");
  }
});

test("get() với locator biến mất trả undefined (không ném)", async () => {
  let registered = null;
  plugin.apply({ skills: { registerProvider: (factory) => { registered = factory(); } } });
  const result = await registered.get({
    name: "ghost", description: "x", invocation: {}, provider: "tangerine-cut",
    source: "bundled", rank: 600, locator: "/không/tồn/tại.md",
    resourceBase: { kind: "directory", path: "/không" }
  });
  assert.equal(result, undefined);
});
