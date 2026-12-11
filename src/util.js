// util dùng chung — không dependency ngoài ajv/yaml
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import Ajv from "ajv";

export function fail(msg) {
  console.error("tc: " + msg);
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

export function tableOf(file) {
  const base = path.basename(file);
  if (base.endsWith(".jsonl")) {
    const stem = base.replace(/\.jsonl$/, "");
    return stem === "audit-log" ? "audit_log" : "generation_run";
  }
  // file thường: tên = tên bảng với dấu gạch → gạch dưới
  return base.replace(/\.ya?ml$/, "").replace(/-/g, "_");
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
  const schemaDir = path.join(root, "ledger", "schema");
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
