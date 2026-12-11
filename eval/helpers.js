// helpers.js — tiện ích dùng chung cho eval attest của tangerine-cut.
// Nguyên tắc attest: "Deterministic assertions first, LLM-as-judge last" —
// mọi helper ở đây chạy THẬT (CLI tc qua spawnSync, git thật, file thật), không mock.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const REPO = path.resolve(HERE, "..");

export function makeTempRoot(tag) {
  return fs.mkdtempSync(path.join(os.tmpdir(), "tc-eval-" + tag + "-"));
}

// copy repo vào thư mục tạm (bỏ node_modules/.git/eval). DỮ LIỆU RUNTIME live
// (ledger/projects, catalog/views, catalog/snapshots, db.sqlite) bị loại sau copy —
// eval không được phụ thuộc dữ liệu mà session agent khác có thể đang ghi song song
// (flaky: copy chạm lúc ghi dở → schema fail thoáng qua).
export function copyRepoTo(dest) {
  fs.mkdirSync(dest, { recursive: true });
  const SKIP = new Set(["node_modules", ".git", "eval", "db.sqlite"]);
  for (const e of fs.readdirSync(REPO, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const s = path.join(REPO, e.name);
    const d = path.join(dest, e.name);
    if (e.isDirectory()) copyTree(s, d);
    else fs.copyFileSync(s, d);
  }
  for (const rel of ["ledger/projects", "catalog/views", "catalog/snapshots"]) {
    fs.rmSync(path.join(dest, rel), { recursive: true, force: true });
  }
}

function copyTree(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".git") continue;
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isDirectory()) copyTree(s, d);
    else fs.copyFileSync(s, d);
  }
}

export function copyDir(src, dest) {
  copyTree(src, dest);
}

// chạy CLI THẬT: node <repo>/bin/tangerine.js <args> với cwd = thư mục thử nghiệm.
// Bỏ TC_SNAPSHOTS_DIR/TC_VIEWS_DIR kế thừa — eval tự soát dữ liệu của nó,
// không phụ thuộc env của người chạy.
const BASE_ENV = (() => {
  const e = { ...process.env };
  delete e.TC_SNAPSHOTS_DIR;
  delete e.TC_VIEWS_DIR;
  delete e.TANGERINE_HOME; // eval điều khiển workdir bằng cwd, không bằng env
  return e;
})();

export function runTc(cwd, args) {
  return spawnSync(process.execPath, [path.join(REPO, "bin", "tangerine.js"), ...args], {
    cwd,
    encoding: "utf8",
    env: BASE_ENV,
  });
}

export function readRepo(rel) {
  return fs.readFileSync(path.join(REPO, rel), "utf8");
}

// tuổi snapshot theo tên thư mục YYYYMMDD (cùng công thức với src/tc-cost.js)
export function ageDaysOf(dirName) {
  const iso = dirName.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
  return Math.floor((Date.now() - new Date(iso + "T00:00:00Z").getTime()) / 86400000);
}

export function ymd(daysAgo) {
  return new Date(Date.now() - daysAgo * 86400000).toISOString().slice(0, 10);
}

export function ymdCompact(iso) {
  return iso.replace(/-/g, "");
}
