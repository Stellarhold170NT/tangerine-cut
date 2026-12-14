// tangerine ledger add / query / sql — cổng ghi và truy vấn sổ cái có kiểm định chặt + đồng bộ db.sqlite
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { makeAjv, resolveAsset } from "./util.js";
import { syncMirror, querySql } from "./tc-index.js";

const ID_FIELD = {
  project: "project_id", episode: "episode_id", scene: "scene_id",
  shot: "shot_id", character: "character_id", prompt_version: "prompt_id",
  generation_run: "run_id", review: "review_id", defect: "defect_id",
  license_record: "license_id", approval: "approval_id", audio_take: "take_id",
  model_snapshot: "snapshot_id", distribution_version: "version_id",
  decision_log: "decision_id", audit_log: "log_id", artifact: "artifact_id",
  asset_state: "state_id", scene_handoff: "handoff_id",
};

const APPEND_ONLY_JSONL = new Set(["generation_run", "audit_log"]);
const APPEND_ONLY_NO_OVERWRITE = new Set(["prompt_version", "generation_run", "model_snapshot", "audit_log", "approval", "decision_log", "license_record"]);

export function runLedgerAdd(root, table, fileArg, projectSlug) {
  if (!table || !ID_FIELD[table]) {
    console.error("✗ bảng không hợp lệ: " + table + ". Hợp lệ: " + Object.keys(ID_FIELD).join(", "));
    return 2;
  }
  if (!fileArg) {
    console.error("dùng: tangerine ledger add <bảng> <file.yaml|json> [--project <slug>]");
    return 2;
  }
  const raw = fileArg === "-" ? fs.readFileSync(0, "utf8") : fs.readFileSync(path.resolve(root, fileArg), "utf8");
  const rec = YAML.parse(raw.replace(/^#[^\n]*\n/gm, ""));
  if (!rec || typeof rec !== "object") {
    console.error("✗ dữ liệu đầu vào rỗng hoặc không phải object YAML/JSON");
    return 2;
  }

  // 1. Validate chặt theo JSON Schema
  const schemaDir = resolveAsset(root, "ledger", "schema");
  const ajv = makeAjv(schemaDir);
  const validate = ajv.getSchema(table + ".schema.json");
  if (!validate) {
    console.error("✗ thiếu schema cho bảng " + table);
    return 2;
  }
  if (!validate(rec)) {
    console.error("✗ bản ghi không khớp schema " + table + ": " + JSON.stringify(validate.errors));
    return 1;
  }
  if (table === "license_record" && rec.legal_ref && !fs.existsSync(resolveAsset(root, rec.legal_ref))) {
    console.error("✗ legal_ref không tồn tại: " + rec.legal_ref);
    return 1;
  }

  const idField = ID_FIELD[table];
  const id = rec[idField];
  const proj = projectSlug || rec.project_id || "default";
  const destDir = path.join(root, "ledger", "projects", proj, table);
  fs.mkdirSync(destDir, { recursive: true });

  // 2. Ghi vào thư mục gốc ledger/projects/
  let destFile;
  if (APPEND_ONLY_JSONL.has(table)) {
    destFile = path.join(destDir, table + ".jsonl");
    if (fs.existsSync(destFile)) {
      const existing = fs.readFileSync(destFile, "utf8").split(/\r?\n/).filter(Boolean);
      for (const line of existing) {
        try {
          const parsed = JSON.parse(line);
          if (parsed[idField] === id) {
            console.error("✗ vi phạm append-only: " + idField + "=" + id + " đã tồn tại trong " + path.relative(root, destFile));
            return 1;
          }
        } catch { /* ignore */ }
      }
    }
    fs.appendFileSync(destFile, JSON.stringify(rec) + "\n");
  } else {
    destFile = path.join(destDir, id + ".yaml");
    if (fs.existsSync(destFile) && APPEND_ONLY_NO_OVERWRITE.has(table)) {
      console.error("✗ vi phạm append-only: bản ghi " + id + " đã tồn tại — tạo bản ghi mới với supersedes thay vì ghi đè");
      return 1;
    }
    fs.writeFileSync(destFile, YAML.stringify(rec));
  }

  // 3. Đồng bộ tức thì vào db.sqlite mirror
  const synced = syncMirror(root, { quiet: true });
  console.log("✓ ghi " + table + "/" + id + " → " + path.relative(root, destFile) + " (db.sqlite: " + synced.records + " bản ghi)");
  return 0;
}

export function runLedgerQuery(root, table, whereExpr, asJson) {
  syncMirror(root, { quiet: true });
  const sql = table
    ? "SELECT table_name, id, file, json FROM record WHERE table_name = '" + table.replace(/'/g, "''") + "' ORDER BY id"
    : "SELECT table_name, id, file, json FROM record ORDER BY table_name, id";
  let rows = querySql(root, sql).map(function (r) {
    return { table_name: r.table_name, id: r.id, file: r.file, data: JSON.parse(r.json) };
  });
  if (whereExpr && whereExpr.includes("=")) {
    const [k, v] = whereExpr.split("=");
    rows = rows.filter(function (r) { return String(r.data[k]) === v; });
  }
  if (asJson) {
    console.log(JSON.stringify(rows, null, 2));
    return 0;
  }
  console.log("| Bảng | ID | File |");
  console.log("|---|---|---|");
  for (const r of rows) console.log("| " + r.table_name + " | " + r.id + " | " + r.file + " |");
  return 0;
}

export function runLedgerSql(root, sql, asJson) {
  syncMirror(root, { quiet: true });
  const rows = querySql(root, sql);
  if (asJson || rows.length === 0) {
    console.log(JSON.stringify(rows, null, 2));
    return 0;
  }
  const cols = Object.keys(rows[0]);
  console.log("| " + cols.join(" | ") + " |");
  console.log("|" + cols.map(function () { return "---"; }).join("|") + "|");
  for (const r of rows) {
    console.log("| " + cols.map(function (c) { return r[c] == null ? "" : String(r[c]); }).join(" | ") + " |");
  }
  return 0;
}
