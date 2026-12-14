// util dùng chung — không dependency ngoài ajv/yaml
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import Ajv from "ajv";

// PKG_ROOT = thư mục chứa gói tangerine-cut đã cài (chứa schema, book, playbooks, skills, legal mặc định)
// WORK_ROOT = thư mục làm việc của người dùng (TANGERINE_HOME hoặc process.cwd())
export const PKG_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function resolveWorkRoot() {
  return process.env.TANGERINE_HOME ? path.resolve(process.env.TANGERINE_HOME) : process.cwd();
}

// Ưu tiên tài sản trong WORK_ROOT (luồng dev trực tiếp trong repo); nếu không có thì fallback về PKG_ROOT (luồng người dùng cuối)
export function resolveAsset(workRoot, ...relParts) {
  const local = path.join(workRoot, ...relParts);
  if (fs.existsSync(local)) return local;
  const packaged = path.join(PKG_ROOT, ...relParts);
  if (fs.existsSync(packaged)) return packaged;
  return local;
}

export function fail(msg) {
  console.error("tangerine: " + msg);
  process.exit(1);
}

export function walk(dir, out) {
  out = out || [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// sổ cái: .yaml/.jsonl; bỏ comment dòng đầu "# fixture" nếu có
export function parseLedgerFile(file) {
  const raw = fs.readFileSync(file, "utf8");
  const records = [];
  if (file.endsWith(".jsonl")) {
    for (const line of raw.split("\n")) {
      const t = line.trim();
      if (t && !t.startsWith("#")) records.push(JSON.parse(t));
    }
  } else if (file.endsWith(".yaml") || file.endsWith(".yml")) {
    const doc = YAML.parse(raw.replace(/^#[^\n]*\n/gm, ""));
    if (doc && typeof doc === "object") records.push(doc);
  }
  return records;
}

const KNOWN_TABLES = new Set([
  "project", "episode", "scene", "shot", "character", "prompt_version",
  "generation_run", "review", "defect", "license_record", "approval",
  "audio_take", "model_snapshot", "distribution_version", "decision_log",
  "audit_log", "artifact", "asset_state", "scene_handoff",
]);

export function tableOf(file) {
  const base = path.basename(file);
  if (base.endsWith(".jsonl")) {
    const stem = base.replace(/\.jsonl$/, "");
    // chấp nhận cả "audit-log.jsonl" (convention fixture) và "audit_log.jsonl"
    // (tên file mà `ledger add audit_log` ghi ra)
    return stem === "audit-log" || stem === "audit_log" ? "audit_log" : "generation_run";
  }
  const stem = base.replace(/\.ya?ml$/, "").replace(/-/g, "_");
  if (KNOWN_TABLES.has(stem)) return stem;
  const parent = path.basename(path.dirname(file)).replace(/-/g, "_");
  if (KNOWN_TABLES.has(parent)) return parent;
  return stem;
}

export function makeAjv(schemaDir) {
  const ajv = new Ajv({ allErrors: true, strict: false });
  for (const f of fs.readdirSync(schemaDir)) {
    if (!f.endsWith(".schema.json")) continue;
    ajv.addSchema(JSON.parse(fs.readFileSync(path.join(schemaDir, f), "utf8")));
  }
  return ajv;
}

export const MEDIA_RE = /^media:\/\/[a-z0-9][a-z0-9-]*\/[\w./-]+$/;

// thu thập toàn bộ bản ghi sổ cái (fix tuỳ chọn: chỉ 1 thư mục)
export function collectRecords(root, onlyDir) {
  const schemaDir = resolveAsset(root, "ledger", "schema");
  const ajv = makeAjv(schemaDir);
  const dirs = [];
  if (onlyDir) dirs.push(onlyDir);
  else {
    const projRoot = path.join(root, "ledger", "projects");
    if (fs.existsSync(projRoot)) {
      for (const e of fs.readdirSync(projRoot, { withFileTypes: true })) {
        if (e.isDirectory()) dirs.push(path.join(projRoot, e.name));
      }
    }
  }
  const records = [];
  for (const d of dirs) {
    for (const file of walk(d)) {
      if (!/\.(ya?ml|jsonl)$/.test(file)) continue;
      const table = tableOf(file);
      const validate = ajv.getSchema(table + ".schema.json");
      if (!validate) continue; // file lạ — không thuộc 17 bảng
      for (const rec of parseLedgerFile(file)) records.push({ table, file, rec });
    }
  }
  return records;
}
