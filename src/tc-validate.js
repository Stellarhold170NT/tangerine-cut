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

  // ---- chọn tập file: fixtures | staged | dir | full ----
  let files = [];
  if (opts.onlyDir) {
    files = walk(opts.onlyDir).filter(function (f) { return /\.(ya?ml|jsonl)$/.test(f); });
  } else if (opts.mode === "fixtures") {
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
    asset_state: "state_id", scene_handoff: "handoff_id",
  };

  // ---- 1. JSON Schema + id pattern ----
  for (const file of files) {
    const table = tableOf(file);
    const validate = ajv.getSchema(table + ".schema.json");
    if (!validate) { add(file + ": không thuộc 19 bảng"); continue; }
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
    asset_state: { project_id: "project", starts_at_scene: "scene", ends_at_scene: "scene", parent_state_id: "asset_state", reference_artifact_ref: "artifact" },
    scene_handoff: { episode_id: "episode", from_scene_id: "scene", to_scene_id: "scene" },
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

  // ---- 2b. Nhất quán trạng thái & ReferenceConflict (§5.7) ----
  const stateById = new Map();
  const artifactById = new Map();
  for (const { table, rec } of records) {
    if (table === "asset_state" && rec.state_id) stateById.set(rec.state_id, rec);
    if (table === "artifact" && rec.artifact_id) artifactById.set(rec.artifact_id, rec);
  }
  const TIGHT_FRAMINGS = new Set(["closeup", "extreme_closeup", "cowboy", "insert"]);

  for (const { table, file, rec } of records) {
    if (table === "asset_state") {
      // kiểm tra excluded_scenes tồn tại
      for (const scId of (Array.isArray(rec.excluded_scenes) ? rec.excluded_scenes : [])) {
        if (!index.has("scene:" + scId)) {
          add(file + ": excluded_scenes chứa scene không tồn tại: " + scId);
        }
      }
      // kiểm tra reference_artifact_ref phải approved khi asset_state approved
      if (rec.status === "approved" && rec.reference_artifact_ref) {
        const art = artifactById.get(rec.reference_artifact_ref);
        if (art && art.status !== "approved") {
          add(file + ": asset_state approved nhưng reference_artifact_ref chưa approved: " + rec.reference_artifact_ref);
        }
      }
      // kiểm tra phả hệ: cùng asset_ref & không vòng lặp
      if (rec.parent_state_id) {
        const parent = stateById.get(rec.parent_state_id);
        if (parent && parent.asset_ref !== rec.asset_ref) {
          add(file + ": parent_state_id (" + rec.parent_state_id + ") khác asset_ref với " + rec.state_id);
        }
        const seen = new Set([rec.state_id]);
        let cur = parent;
        while (cur) {
          if (seen.has(cur.state_id)) {
            add(file + ": vòng lặp phả hệ asset_state tại " + rec.state_id + " -> " + cur.state_id);
            break;
          }
          seen.add(cur.state_id);
          cur = cur.parent_state_id ? stateById.get(cur.parent_state_id) : null;
        }
      }
    }

    if (table === "scene_handoff") {
      if (rec.from_scene_id && rec.from_scene_id === rec.to_scene_id) {
        add(file + ": scene_handoff có from_scene_id trùng to_scene_id: " + rec.to_scene_id);
      }
      if (rec.master_shot_ref && !index.has("artifact:" + rec.master_shot_ref) && !index.has("shot:" + rec.master_shot_ref)) {
        add(file + ": master_shot_ref không tồn tại trong artifact/shot: " + rec.master_shot_ref);
      }
      for (const stId of (Array.isArray(rec.active_state_ids) ? rec.active_state_ids : [])) {
        const st = stateById.get(stId);
        if (!st) add(file + ": scene_handoff active_state_ids không tồn tại: " + stId);
        else if (Array.isArray(st.excluded_scenes) && st.excluded_scenes.includes(rec.to_scene_id)) {
          add(file + ": scene_handoff gắn trạng thái " + stId + " nhưng trạng thái này loại trừ " + rec.to_scene_id);
        }
      }
    }

    if (table === "shot") {
      for (const artId of (Array.isArray(rec.reference_artifact_ids) ? rec.reference_artifact_ids : [])) {
        if (!index.has("artifact:" + artId)) {
          add(file + ": reference_artifact_ids không tồn tại: " + artId);
        }
      }
      const boundStates = [];
      for (const stId of (Array.isArray(rec.active_state_ids) ? rec.active_state_ids : [])) {
        const st = stateById.get(stId);
        if (!st) {
          add(file + ": shot.active_state_ids không tồn tại: " + stId);
          continue;
        }
        if (Array.isArray(st.excluded_scenes) && st.excluded_scenes.includes(rec.scene_id)) {
          add(file + ": ReferenceConflict — shot " + rec.shot_id + " dùng trạng thái " + stId + " đang loại trừ scene " + rec.scene_id);
        }
        if (rec.framing && TIGHT_FRAMINGS.has(rec.framing) && st.asset_kind === "location" && st.reference_framing === "wide") {
          add(file + ": ReferenceConflict — shot cận cảnh (" + rec.framing + ") không được gắn location góc rộng (" + stId + ")");
        }
        boundStates.push(st);
      }
      // kiểm tra xung đột hướng (orientation / vehicle_facing) trên cùng asset_ref
      const byAsset = new Map();
      for (const st of boundStates) {
        const prev = byAsset.get(st.asset_ref);
        if (!prev) {
          byAsset.set(st.asset_ref, st);
          continue;
        }
        const a1 = prev.attributes || {};
        const a2 = st.attributes || {};
        for (const key of ["orientation", "vehicle_facing"]) {
          if (a1[key] && a2[key] && String(a1[key]) !== String(a2[key])) {
            add(file + ": ReferenceConflict — xung đột " + key + " trên " + st.asset_ref + " giữa " + prev.state_id + " (" + a1[key] + ") và " + st.state_id + " (" + a2[key] + ")");
          }
        }
      }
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
