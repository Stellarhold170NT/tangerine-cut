// tc ledger validate — luật §5.7 của design.md
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import YAML from "yaml";
import { makeAjv, parseLedgerFile, tableOf, walk, MEDIA_RE, resolveAsset } from "./util.js";

const REQUIRED_ID = /^[a-z][a-z0-9-]{1,63}$/;

// Dữ liệu giá là runtime data — KHÔNG nằm trong repo chính (source of truth).
// Repo chính chỉ giữ catalog/fixtures (mẫu test). Override bằng env:
//   TC_SNAPSHOTS_DIR (mặc định catalog/snapshots) — repo dữ liệu
//   TC_VIEWS_DIR     (mặc định catalog/views)     — view dựng lại
export function snapshotsRel() {
  return process.env.TC_SNAPSHOTS_DIR || "catalog/snapshots";
}
export function snapshotsDir(root) {
  return path.resolve(root, snapshotsRel());
}
export function viewsRel() {
  return process.env.TC_VIEWS_DIR || "catalog/views";
}
export function viewsDir(root) {
  return path.resolve(root, viewsRel());
}

// đọc toàn bộ lịch sử snapshot (không ghi đè) phục vụ index.db + phân tích biến động giá
export function collectAllSnapshots(root) {
  const snapRoot = snapshotsDir(root);
  const rel = snapshotsRel();
  const rows = [];
  if (!fs.existsSync(snapRoot)) return rows;
  for (const d of fs.readdirSync(snapRoot).sort()) {
    const pdir = path.join(snapRoot, d);
    if (!fs.statSync(pdir).isDirectory()) continue;
    for (const f of fs.readdirSync(pdir).sort()) {
      if (!f.endsWith(".yaml")) continue;
      const raw = fs.readFileSync(path.join(pdir, f), "utf8");
      const doc = YAML.parse(raw.replace(/^#[^\n]*\n/gm, ""));
      if (!doc || !Array.isArray(doc.models)) continue;
      for (const m of doc.models) {
        rows.push({
          ...m,
          provider: m.provider || doc.provider || f.replace(/\.yaml$/, ""),
          source_url: m.source_url || doc.source_url || "",
          captured_dir: d,
          source_path: rel + "/" + d + "/" + f,
        });
      }
    }
  }
  return rows;
}

// dựng lại giá hiện hành từ thư mục snapshot — deterministic (nguyên tắc 13)
export function rebuildPrices(root) {
  const rel = snapshotsRel();
  const best = new Map(); // model -> record gần nhất (thư mục YYYYMMDD sort tăng dần)
  for (const row of collectAllSnapshots(root)) {
    best.set(row.model, row);
  }
  const models = [...best.values()].sort(function (a, b) { return a.model.localeCompare(b.model); });
  return { generated_from: rel + "/**", models };
}

export function runValidate(root, opts) {
  const errors = [];
  const add = function (msg) { errors.push(msg); };

  const schemaDir = resolveAsset(root, "ledger", "schema");
  if (!fs.existsSync(schemaDir)) add("thiếu ledger/schema/ — fail closed (nguyên tắc 9)");

  // ---- chọn tập file: fixtures | staged | full ----
  let files = [];
  if (opts.mode === "fixtures") {
    files = walk(path.join(root, "test", "fixtures", "ledger")).filter(function (f) { return /\.(ya?ml|jsonl)$/.test(f); });
  } else if (opts.mode === "staged") {
    const out = execFileSync("git", ["diff", "--cached", "--name-only", "-z"], { cwd: root, encoding: "utf8" });
    files = out.split("\0").filter(Boolean).map(function (p) { return path.join(root, p); })
      .filter(function (f) { return fs.existsSync(f) && /\.(ya?ml|jsonl)$/.test(f) && f.includes("ledger"); });
  } else {
    const proj = path.join(root, "ledger", "projects");
    files = fs.existsSync(proj)
      ? walk(proj).filter(function (f) { return /\.(ya?ml|jsonl)$/.test(f); })
      : [];
    files = files.concat(
      walk(path.join(root, "test", "fixtures", "ledger")).filter(function (f) { return /\.(ya?ml|jsonl)$/.test(f); }));
  }

  const ajv = makeAjv(schemaDir);
  const records = [];
  const index = new Set(); // "table:id"
  const ID_FIELD = {
    project: "project_id", episode: "episode_id", scene: "scene_id",
    shot: "shot_id", character: "character_id", prompt_version: "prompt_id",
    generation_run: "run_id", review: "review_id", defect: "defect_id",
    license_record: "license_id", approval: "approval_id", audio_take: "take_id",
    model_snapshot: "snapshot_id", distribution_version: "version_id",
    decision_log: "decision_id", audit_log: "log_id", artifact: "artifact_id",
  };

  // ---- 1. JSON Schema + id pattern ----
  for (const file of files) {
    const table = tableOf(file);
    const validate = ajv.getSchema(table + ".schema.json");
    if (!validate) { add(file + ": không thuộc 17 bảng"); continue; }
    let recs;
    try { recs = parseLedgerFile(file); }
    catch (e) { add(file + ": parse lỗi — " + e.message); continue; }
    for (const rec of recs) {
      if (!validate(rec)) add(file + ": " + JSON.stringify(validate.errors).slice(0, 300));
      records.push({ table, file, rec });
      const idField = ID_FIELD[table];
      if (idField && rec[idField]) index.add(table + ":" + rec[idField]);
    }
  }

  // ---- 2. toàn vẹn tham chiếu ----
  // Giữ chỗ reserved (design.md §5.4): quyết định trước khi chọn model (pre-GĐ3)
  // dùng đúng giá trị này cho decision_log.model_snapshot_id — mọi giá trị khác
  // vẫn phải trỏ tới bản ghi model_snapshot thật.
  const NO_MODEL_MARKER = "no-model-selected-yet";
  const REF = {
    episode: { project_id: "project" },
    scene: { episode_id: "episode" },
    shot: { scene_id: "scene" },
    character: { project_id: "project" },
    prompt_version: { shot_id: "shot" },
    generation_run: { shot_id: "shot", prompt_id: "prompt_version", model_snapshot_id: "model_snapshot" },
    audio_take: { character_id: "character", voice_license_ref: "license_record" },
    distribution_version: { episode_id: "episode" },
    decision_log: { project_id: "project", model_snapshot_id: "model_snapshot" },
    defect: { run_ref: "generation_run", episode_id: "episode" },
    license_record: { model_snapshot_id: "model_snapshot" },
    review: {}, approval: {}, model_snapshot: {},
  };
  for (const { table, file, rec } of records) {
    for (const [field, target] of Object.entries(REF[table] || {})) {
      const v = rec[field];
      const reserved = table === "decision_log" && field === "model_snapshot_id" && v === NO_MODEL_MARKER;
      if (v && !reserved && !index.has(target + ":" + v)) {
        add(file + ": ref hỏng — " + field + "=" + v + " không tồn tại (" + target + ")");
      }
    }
    if (table === "license_record" && rec.legal_ref) {
      const legalPath = resolveAsset(root, rec.legal_ref);
      if (!fs.existsSync(legalPath)) {
        add(file + ": legal_ref không tồn tại — " + rec.legal_ref);
      }
    }
    // canonical_sheet_ref phải trỏ Artifact approved (§5.7 — locked cũng không đủ)
    if (table === "character" && rec.canonical_sheet_ref) {
      const art = records.find(function (r) { return r.table === "artifact" && r.rec.artifact_id === rec.canonical_sheet_ref; });
      if (!art) add(file + ": canonical_sheet_ref không tồn tại: " + rec.canonical_sheet_ref);
      else if (art.rec.status !== "approved") add(file + ": canonical_sheet_ref chưa approved: " + rec.canonical_sheet_ref);
    }
  }

  // ---- 3. media path rule (§5.6): cấm path tuyệt đối, media:// phải đúng mẫu ----
  const ABS = /^\/|^\\\\|^[A-Za-z]:\\/;
  const scanMedia = function (o, file, where) {
    if (o === null || typeof o !== "object") return;
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === "string") {
        if (ABS.test(v) && /(path|ref|dir|file|url)/i.test(k) && !/^https?:/.test(v)) {
          add(file + ": path tuyệt đối cấm (" + where + "." + k + ") — dùng media://alias/…");
        } else if (v.startsWith("media://") && !MEDIA_RE.test(v)) {
          add(file + ": media:// sai mẫu (" + where + "." + k + "): " + v);
        }
      } else if (typeof v === "object") {
        scanMedia(v, file, where + "." + k);
      }
    }
  };
  for (const { file, rec } of records) scanMedia(rec, file, tableOf(file));

  // ---- 4. view hiện tại khớp lịch sử (nguyên tắc 13) ----
  const snapRoot = snapshotsDir(root);
  const viewPath = path.join(viewsDir(root), "prices.json");
  if (fs.existsSync(snapRoot) && fs.readdirSync(snapRoot).length > 0) {
    const rebuilt = rebuildPrices(root);
    const current = fs.existsSync(viewPath) ? JSON.parse(fs.readFileSync(viewPath, "utf8")) : null;
    if (!current) add("catalog/views/prices.json thiếu — chạy `tc price current` (view không được sửa tay)");
    else if (JSON.stringify(rebuilt) !== JSON.stringify(current)) {
      add("catalog/views/prices.json lệch với lịch sử snapshot — chạy `tc price current`");
    }
  }

  for (const e of errors) console.error("  ✗ " + e);
  if (errors.length === 0) {
    console.log("✓ " + files.length + " file, " + records.length + " bản ghi — hợp lệ");
    return 0;
  }
  console.error("✗ " + errors.length + " lỗi validate (fail closed)");
  return 4;
}
