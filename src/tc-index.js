// tc index rebuild — index.db là chỉ mục dẫn xuất, dựng lại tất định (nguyên tắc 1)
// node:sqlite (Node >=22.5). Không có sqlite → báo nhưng không chết (file mới là nguồn sự thật).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { collectRecords } from "./util.js";

export function runIndex(root) {
  const dbPath = path.join(root, "index.db");
  let DatabaseSync;
  try { ({ DatabaseSync } = createRequire(import.meta.url)("node:sqlite")); }
  catch {
    console.error("node:sqlite không khả dụng trên Node này — bỏ qua index (chỉ mục tuỳ chọn, file là nguồn sự thật)");
    return 0;
  }

  const db = new DatabaseSync(dbPath);
  db.exec("DROP TABLE IF EXISTS record");
  db.exec("CREATE TABLE record (table_name TEXT, id TEXT, file TEXT, json TEXT)");
  const ins = db.prepare("INSERT INTO record VALUES (?, ?, ?, ?)");
  const records = collectRecords(root, null);
  const idFields = ["id", "run_id", "log_id", "artifact_id", "snapshot_id", "decision_id",
    "approval_id", "take_id", "version_id", "defect_id", "review_id", "prompt_id",
    "shot_id", "scene_id", "episode_id", "character_id", "license_id", "project_id"];
  for (const { table, file, rec } of records) {
    let id = "";
    for (const f of idFields) { if (rec[f]) { id = rec[f]; break; } }
    ins.run(table, id, path.relative(root, file), JSON.stringify(rec));
  }
  db.exec("CREATE INDEX IF NOT EXISTS idx_record_id ON record (table_name, id)");
  const n = db.prepare("SELECT COUNT(*) AS n FROM record").get().n;
  db.close();
  console.log("index.db dựng lại: " + n + " bản ghi (deterministic từ file)");
  return 0;
}
