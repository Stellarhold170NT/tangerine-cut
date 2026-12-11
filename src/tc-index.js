// tangerine index rebuild — index.db là chỉ mục SQLite dựng lại tất định từ file gốc (nguyên tắc 1)
// Nạp đủ 3 lớp quan hệ: ledger (record + generation_runs), catalog/models.yaml (models),
// và toàn bộ lịch sử giá (price_snapshots) để truy vấn SQL & thống kê.
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { createRequire } from "node:module";
import { collectRecords } from "./util.js";
import { collectAllSnapshots } from "./tc-validate.js";

export function runIndex(root) {
  const dbPath = path.join(root, "index.db");
  let DatabaseSync;
  try { ({ DatabaseSync } = createRequire(import.meta.url)("node:sqlite")); }
  catch {
    console.error("node:sqlite không khả dụng trên Node này — bỏ qua index (file vẫn là nguồn sự thật)");
    return 0;
  }

  const db = new DatabaseSync(dbPath);
  db.exec(`
    DROP TABLE IF EXISTS record;
    DROP TABLE IF EXISTS models;
    DROP TABLE IF EXISTS price_snapshots;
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
    "shot_id", "scene_id", "episode_id", "character_id", "license_id", "project_id"];
  for (const { table, file, rec } of records) {
    let id = "";
    for (const f of idFields) { if (rec[f]) { id = rec[f]; break; } }
    insRec.run(table, id, path.relative(root, file), JSON.stringify(rec));
    if (table === "generation_run") {
      const cost = rec.cost && typeof rec.cost.usd === "number" ? rec.cost.usd : (typeof rec.cost_usd === "number" ? rec.cost_usd : 0);
      insRun.run(rec.run_id || id, rec.shot_id || "", rec.model_snapshot_id || "", rec.verdict || "", cost, rec.created_at || "");
    }
  }

  // 2. Catalog models
  const modelsFile = path.join(root, "catalog", "models.yaml");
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

  // 3. Full time-series price snapshots
  const insPrice = db.prepare("INSERT INTO price_snapshots VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
  const snaps = collectAllSnapshots(root);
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
  }

  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_record_id ON record (table_name, id);
    CREATE INDEX IF NOT EXISTS idx_price_model_date ON price_snapshots (model, captured_date);
    CREATE INDEX IF NOT EXISTS idx_runs_snapshot ON generation_runs (model_snapshot_id, verdict);
  `);

  const nRec = db.prepare("SELECT COUNT(*) AS n FROM record").get().n;
  db.close();
  console.log("index.db dựng lại: " + nRec + " bản ghi sổ cái, " + modelCount + " model, " + snaps.length + " snapshot giá");
  return 0;
}
