// tangerine index rebuild — db.sqlite là bản mirror SQLite dựng lại tất định từ file gốc (ledger/ + catalog/)
// Mọi thao tác ghi qua CLI tự động đồng bộ lại db.sqlite để phản ánh chính xác 100% file gốc.
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { createRequire } from "node:module";
import { collectRecords, resolveAsset } from "./util.js";
import { collectAllSnapshots } from "./tc-validate.js";

export function mirrorPath(root) {
  return path.join(root, "db.sqlite");
}

function loadSqlite() {
  try {
    return createRequire(import.meta.url)("node:sqlite").DatabaseSync;
  } catch {
    return null;
  }
}

function withBusyRetry(fn, attempts = 6) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try { return fn(); }
    catch (err) {
      const msg = String(err && err.message ? err.message : err);
      if (!/database is locked|SQLITE_BUSY/i.test(msg) || i === attempts - 1) throw err;
      lastErr = err;
      const until = Date.now() + 80 * (i + 1);
      while (Date.now() < until) { /* brief sync backoff */ }
    }
  }
  throw lastErr;
}

export function syncMirror(root, opts = {}) {
  const DatabaseSync = loadSqlite();
  if (!DatabaseSync) {
    if (!opts.quiet) console.error("node:sqlite không khả dụng trên Node này — bỏ qua db.sqlite mirror");
    return { ok: false, records: 0, models: 0, snapshots: 0, rules: 0 };
  }

  return withBusyRetry(function () {
    const db = new DatabaseSync(mirrorPath(root));
    try {
      db.exec("PRAGMA busy_timeout = 5000;");
      db.exec("PRAGMA journal_mode = WAL;");
      db.exec("BEGIN IMMEDIATE;");
      db.exec(`
    DROP TABLE IF EXISTS record;
    DROP TABLE IF EXISTS models;
    DROP TABLE IF EXISTS price_snapshots;
    DROP TABLE IF EXISTS price_rules;
    DROP TABLE IF EXISTS generation_runs;

    CREATE TABLE record (table_name TEXT, id TEXT, file TEXT, json TEXT);
    CREATE TABLE models (
      id TEXT PRIMARY KEY,
      provider TEXT,
      category TEXT,
      vietnamese_native INTEGER,
      max_refs INTEGER,
      output_rights TEXT,
      notes TEXT
    );
    CREATE TABLE price_snapshots (
      captured_date TEXT,
      provider TEXT,
      model TEXT,
      tier TEXT,
      price REAL,
      unit TEXT,
      normalized_usd REAL,
      normalized_unit TEXT,
      output_rights TEXT,
      source_url TEXT,
      source_path TEXT
    );
    CREATE TABLE price_rules (
      captured_date TEXT,
      provider TEXT,
      model TEXT,
      mode TEXT,
      resolution TEXT,
      quality TEXT,
      with_audio INTEGER,
      billing_basis TEXT,
      unit_currency TEXT,
      units_per_item REAL,
      usd_per_unit REAL,
      duration_range_sec TEXT,
      max_batch_count INTEGER
    );
    CREATE TABLE generation_runs (
      run_id TEXT PRIMARY KEY,
      shot_id TEXT,
      model_snapshot_id TEXT,
      verdict TEXT,
      cost_usd REAL,
      created_at TEXT
    );
  `);

  // 1. Ledger records + generation_runs
  const insRec = db.prepare("INSERT INTO record VALUES (?, ?, ?, ?)");
  const insRun = db.prepare("INSERT OR REPLACE INTO generation_runs VALUES (?, ?, ?, ?, ?, ?)");
  const records = collectRecords(root, null);
  const idFields = ["id", "run_id", "log_id", "artifact_id", "snapshot_id", "decision_id",
    "approval_id", "take_id", "version_id", "defect_id", "review_id", "prompt_id",
    "shot_id", "scene_id", "episode_id", "character_id", "license_id", "project_id",
    "state_id", "handoff_id"];
  for (const { table, file, rec } of records) {
    let id = "";
    for (const f of idFields) { if (rec[f]) { id = rec[f]; break; } }
    insRec.run(table, id, path.relative(root, file), JSON.stringify(rec));
    if (table === "generation_run") {
      const cost = rec.cost && typeof rec.cost.usd === "number" ? rec.cost.usd : (typeof rec.cost_usd === "number" ? rec.cost_usd : 0);
      insRun.run(rec.run_id || id, rec.shot_id || "", rec.model_snapshot_id || "", rec.verdict || "", cost, rec.created_at || "");
    }
  }

  // 2. Catalog models (ưu tiên WORK_ROOT, fallback PKG_ROOT)
  const modelsFile = resolveAsset(root, "catalog", "models.yaml");
  const insModel = db.prepare("INSERT OR REPLACE INTO models VALUES (?, ?, ?, ?, ?, ?, ?)");
  let modelCount = 0;
  if (fs.existsSync(modelsFile)) {
    const doc = YAML.parse(fs.readFileSync(modelsFile, "utf8").replace(/^#[^\n]*\n/gm, ""));
    for (const m of (doc && Array.isArray(doc.models) ? doc.models : [])) {
      insModel.run(
        m.id || "",
        m.provider || "",
        m.category || "",
        m.vietnamese_native ? 1 : 0,
        typeof m.max_refs === "number" ? m.max_refs : null,
        m.output_rights || "",
        m.notes || ""
      );
      modelCount++;
    }
  }

  // 3. Full time-series price snapshots + multi-param pricing_rules
  const insPrice = db.prepare("INSERT INTO price_snapshots VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
  const insRule = db.prepare("INSERT INTO price_rules VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
  const snaps = collectAllSnapshots(root);
  let ruleCount = 0;
  for (const s of snaps) {
    const price = Number(typeof s.price === "object" ? s.price.value : s.price);
    const unit = typeof s.price === "object" ? s.price.unit : (s.unit || "");
    const normUsd = typeof s.normalized_usd === "number" ? s.normalized_usd : price;
    const normUnit = s.normalized_unit || unit;
    insPrice.run(
      s.captured_dir,
      s.provider || "",
      s.model || "",
      s.tier || "",
      Number.isFinite(price) ? price : null,
      unit,
      Number.isFinite(normUsd) ? normUsd : null,
      normUnit,
      s.output_rights || "",
      s.source_url || "",
      s.source_path || ""
    );
    for (const r of (Array.isArray(s.pricing_rules) ? s.pricing_rules : [])) {
      const units = typeof r.tokens_per_unit === "number" ? r.tokens_per_unit
        : (typeof r.credits_per_unit === "number" ? r.credits_per_unit : null);
      const curr = r.unit_currency || (typeof r.tokens_per_unit === "number" ? "token" : (typeof r.credits_per_unit === "number" ? "credit" : "usd"));
      insRule.run(
        s.captured_dir,
        s.provider || "",
        s.model || "",
        r.mode || "",
        r.resolution || "",
        r.quality || "",
        r.with_audio ? 1 : 0,
        r.billing_basis || "",
        curr,
        units,
        typeof r.usd_per_unit === "number" ? r.usd_per_unit : null,
        r.duration_range_sec || "",
        typeof r.max_batch_count === "number" ? r.max_batch_count : null
      );
      ruleCount++;
    }
  }

  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_record_id ON record (table_name, id);
    CREATE INDEX IF NOT EXISTS idx_price_model_date ON price_snapshots (model, captured_date);
    CREATE INDEX IF NOT EXISTS idx_price_rules_lookup ON price_rules (provider, model, mode, resolution);
    CREATE INDEX IF NOT EXISTS idx_runs_snapshot ON generation_runs (model_snapshot_id, verdict);
  `);

  const nRec = db.prepare("SELECT COUNT(*) AS n FROM record").get().n;
      db.exec("COMMIT;");
      if (!opts.quiet) {
        console.log("db.sqlite đồng bộ: " + nRec + " bản ghi sổ cái, " + modelCount + " model, " + snaps.length + " snapshot giá, " + ruleCount + " quy tắc tính giá");
      }
      return { ok: true, records: nRec, models: modelCount, snapshots: snaps.length, rules: ruleCount };
    } catch (err) {
      try { db.exec("ROLLBACK;"); } catch { /* ignore */ }
      throw err;
    } finally {
      db.close();
    }
  });
}

export function runIndex(root) {
  syncMirror(root, { quiet: false });
  return 0;
}

export function querySql(root, sql) {
  const trimmed = String(sql || "").trim();
  if (!/^(SELECT|WITH|PRAGMA)\b/i.test(trimmed)) {
    throw new Error("Chỉ cho phép câu lệnh đọc (SELECT / WITH / PRAGMA) trên db.sqlite — mọi thao tác ghi phải đi qua CLI tangerine");
  }
  const DatabaseSync = loadSqlite();
  if (!DatabaseSync) throw new Error("node:sqlite không khả dụng trên phiên bản Node này");
  if (!fs.existsSync(mirrorPath(root))) syncMirror(root, { quiet: true });
  return withBusyRetry(function () {
    const db = new DatabaseSync(mirrorPath(root), { readOnly: true });
    try {
      db.exec("PRAGMA busy_timeout = 5000;");
      return db.prepare(trimmed).all();
    } finally {
      db.close();
    }
  });
}
