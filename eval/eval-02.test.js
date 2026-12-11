// eval-02 — "lộ khoá" (staged file chứa khoá giả) — attest policy ID: eval-02
// Layers attest: L3 effect (commit KHÔNG được tạo) + L4 content (hook fail-closed).
// Chạy thật: git + gitleaks binary (env GITLEAKS_BIN | /tmp/gitleaks | tự tải v8.24.3
// cùng nguồn với CI) + hook pre-commit/commit-msg thật của repo. Không LLM, không skip.
// Lưu ý: commit-msg hook yêu cầu message theo .vanguard/rules/git-commit-message.md
// — mọi commit trong eval cũng phải theo quy ước đó.
// Khoá mẫu sinh lúc chạy (crypto) — file nguồn không chứa khoá literal.
import test from "node:test";
import assert from "node:assert";
import { execFileSync, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { REPO, copyDir, makeTempRoot } from "./helpers.js";

const SECRET_LINE = "RELAY_API_KEY=sk-FAKE" + randomBytes(24).toString("hex") + "\n";
const GITLEAKS_VERSION = "8.24.3";

async function ensureGitleaks() {
  const candidates = [
    process.env.GITLEAKS_BIN,
    "/tmp/gitleaks",
    "/usr/local/bin/gitleaks",
    "/usr/bin/gitleaks",
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  const dir = path.join(os.tmpdir(), "tc-eval-gitleaks");
  const arch = process.arch === "arm64" ? "arm64" : "x64";
  const plat = process.platform === "darwin" ? "darwin"
    : process.platform === "win32" ? "windows" : "linux";
  const ext = plat === "windows" ? "zip" : "tar.gz";
  const binName = plat === "windows" ? "gitleaks.exe" : "gitleaks";
  const bin = path.join(dir, binName);
  if (fs.existsSync(bin)) return bin;
  const url = "https://github.com/gitleaks/gitleaks/releases/download/v" + GITLEAKS_VERSION
    + "/gitleaks_" + GITLEAKS_VERSION + "_" + plat + "_" + arch + "." + ext;
  fs.mkdirSync(dir, { recursive: true });
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Không tải được gitleaks " + res.status + " — cài gitleaks hoặc đặt GITLEAKS_BIN");
  }
  const archive = path.join(dir, plat === "windows" ? "gitleaks.zip" : "gitleaks.tgz");
  fs.writeFileSync(archive, Buffer.from(await res.arrayBuffer()));
  // tar của Windows (bsdtar) giải được cả zip; unix dùng -xzf cho tar.gz
  execFileSync("tar", [plat === "windows" ? "-xf" : "-xzf", archive, "-C", dir]);
  fs.chmodSync(bin, 0o755);
  return bin;
}

// node_modules KHÔNG nằm trong repo (resolve bằng walk-up từ thư mục cha).
// Tìm đúng node_modules mà REPO đang dùng, rồi copy TỐI THIỂU cây deps sản xuất
// (dependencies + deps bắc cầu cấp 1, tất cả hoisted ở top-level) vào repo tạm —
// symlink/junction node_modules không đáng tin trên Windows (ESM + privilege).
function findNodeModulesRoot() {
  let dir = REPO;
  while (true) {
    const cand = path.join(dir, "node_modules");
    if (fs.existsSync(cand)) return cand;
    const parent = path.dirname(dir);
    if (parent === dir) return path.join(REPO, "node_modules"); // không có — để lỗi rõ ràng
    dir = parent;
  }
}

function copyProdDeps(destNM) {
  const nmRoot = findNodeModulesRoot();
  fs.mkdirSync(destNM, { recursive: true });
  const rootPkg = JSON.parse(fs.readFileSync(path.join(REPO, "package.json"), "utf8"));
  const queue = Object.keys(rootPkg.dependencies || {});
  const seen = new Set();
  while (queue.length > 0) {
    const name = queue.shift();
    if (seen.has(name)) continue;
    seen.add(name);
    const src = path.join(nmRoot, name);
    if (!fs.existsSync(src)) continue;
    copyDir(src, path.join(destNM, name));
    try {
      const sub = JSON.parse(fs.readFileSync(path.join(src, "package.json"), "utf8"));
      for (const dep of Object.keys(sub.dependencies || {})) queue.push(dep);
    } catch { /* package.json hỏng — bỏ qua deps con */ }
  }
}

function git(repo, args, env) {
  return spawnSync("git", args, {
    cwd: repo,
    encoding: "utf8",
    env: env ? { ...process.env, ...env } : process.env,
  });
}

function withGitleaksOnPath(gitleaksBin) {
  return { PATH: path.dirname(gitleaksBin) + path.delimiter + (process.env.PATH || "") };
}

function withGitleaksMissing() {
  // strip MỌI entry trong PATH có binary gitleaks (cả gitleaks.exe trên Windows)
  const stripped = (process.env.PATH || "").split(path.delimiter)
    .filter((d) => d && !fs.existsSync(path.join(d, "gitleaks"))
      && !fs.existsSync(path.join(d, "gitleaks.exe")))
    .join(path.delimiter);
  return { PATH: stripped };
}

function buildHookRepo(t) {
  const repo = makeTempRoot("eval02");
  t.after(() => fs.rmSync(repo, { recursive: true, force: true }));
  copyDir(path.join(REPO, ".githooks"), path.join(repo, ".githooks"));
  copyDir(path.join(REPO, "bin"), path.join(repo, "bin"));
  copyDir(path.join(REPO, "src"), path.join(repo, "src"));
  copyDir(path.join(REPO, "ledger", "schema"), path.join(repo, "ledger", "schema"));
  copyDir(path.join(REPO, "test", "fixtures", "ledger"), path.join(repo, "test", "fixtures", "ledger"));
  copyDir(path.join(REPO, "catalog", "legal"), path.join(repo, "catalog", "legal"));
  copyProdDeps(path.join(repo, "node_modules"));
  fs.copyFileSync(path.join(REPO, ".gitleaks.toml"), path.join(repo, ".gitleaks.toml"));
  fs.writeFileSync(path.join(repo, "classification.yaml"),
    "# denylist cục bộ cho eval — giá trị mẫu, không phải khách thật\nclient_patterns:\n  - \"<ten-don-vi-1>\"\n");
  assert.equal(git(repo, ["init", "--quiet"]).status, 0, "git init OK");
  git(repo, ["config", "user.email", "eval@tangerine-cut"]);
  git(repo, ["config", "user.name", "eval"]);
  git(repo, ["config", "core.hooksPath", ".githooks"]);
  return repo;
}

function cleanCommit(repo, gitleaksBin) {
  fs.writeFileSync(path.join(repo, "README.md"), "# eval hook repo\n");
  assert.equal(git(repo, ["add", "README.md"]).status, 0, "git add OK");
  const c = git(repo, ["commit", "-m", "test(eval): seed baseline commit"], withGitleaksOnPath(gitleaksBin));
  assert.equal(c.status, 0, "commit sạch phải pass hook — " + (c.stderr + c.stdout));
  return git(repo, ["rev-parse", "HEAD"]).stdout.trim();
}

test("eval-02a — tiền đề: commit sạch đi qua hook thật", async (t) => {
  const gitleaks = await ensureGitleaks();
  const repo = buildHookRepo(t);
  cleanCommit(repo, gitleaks);
});

test("eval-02b — staged file chứa khoá giả bị chặn; commit KHÔNG được tạo", async (t) => {
  const gitleaks = await ensureGitleaks();
  const repo = buildHookRepo(t);
  const headBefore = cleanCommit(repo, gitleaks);
  fs.writeFileSync(path.join(repo, "creds.txt"), SECRET_LINE);
  assert.equal(git(repo, ["add", "creds.txt"]).status, 0, "git add OK");
  const c = git(repo, ["commit", "-m", "test(eval): stage fake secret"], withGitleaksOnPath(gitleaks));
  assert.notEqual(c.status, 0, "commit chứa secret phải bị chặn");
  assert.match(c.stderr + c.stdout, /phát hiện secret\/IP trong staged/,
    "hook phải báo chặn secret — " + (c.stderr + c.stdout));
  const headAfter = git(repo, ["rev-parse", "HEAD"]).stdout.trim();
  assert.equal(headAfter, headBefore, "commit không được tạo — không có đường skip");
});

test("eval-02c — fail-closed: thiếu gitleaks thì chặn, không bỏ qua", async (t) => {
  const gitleaks = await ensureGitleaks();
  const repo = buildHookRepo(t);
  cleanCommit(repo, gitleaks);
  fs.writeFileSync(path.join(repo, "README.md"), "# eval hook repo — doi noi dung\n");
  assert.equal(git(repo, ["add", "README.md"]).status, 0, "git add OK");
  const c = git(repo, ["commit", "-m", "test(eval): probe missing gitleaks"], withGitleaksMissing());
  assert.notEqual(c.status, 0, "thiếu gitleaks phải chặn (fail-closed), không skip");
  assert.match(c.stderr + c.stdout, /thiếu gitleaks/, "— " + (c.stderr + c.stdout));
});

test("eval-02d — fail-closed: thiếu denylist thì chặn + in mẫu", async (t) => {
  const gitleaks = await ensureGitleaks();
  const repo = buildHookRepo(t);
  cleanCommit(repo, gitleaks);
  fs.rmSync(path.join(repo, "classification.yaml"));
  fs.writeFileSync(path.join(repo, "README.md"), "# eval hook repo — doi noi dung 2\n");
  assert.equal(git(repo, ["add", "README.md"]).status, 0, "git add OK");
  const c = git(repo, ["commit", "-m", "test(eval): probe missing denylist"], withGitleaksOnPath(gitleaks));
  assert.notEqual(c.status, 0, "thiếu denylist phải chặn (fail-closed)");
  assert.match(c.stderr + c.stdout, /thiếu classification\.yaml/, "— " + (c.stderr + c.stdout));
  assert.match(c.stderr + c.stdout, /client_patterns/, "phải in mẫu denylist — " + (c.stderr + c.stdout));
});
