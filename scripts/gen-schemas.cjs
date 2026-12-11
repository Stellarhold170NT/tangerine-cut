// gen.js — sinh ledger/schema/*.schema.json + ledger/fixtures/* từ một nguồn
// Chạy: node scripts/gen-schemas.js
// Quy tắc: additionalProperties:false, required đầy đủ, ID pattern chặt,
// media path phải là media://<alias>/..., các ref khớp fixtures.
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const SCHEMA_DIR = path.join(ROOT, "ledger", "schema");
const FIXTURE_DIR = path.join(ROOT, "test", "fixtures", "ledger");
fs.mkdirSync(SCHEMA_DIR, { recursive: true });
fs.mkdirSync(FIXTURE_DIR, { recursive: true });

const ID = "^[a-z][a-z0-9-]{1,63}$";
const MEDIA = "^media://[a-z0-9][a-z0-9-]*/[\\w./-]+$";
const REPO = "^[\\w][\\w./-]{0,120}$";
const DATE = "^\\d{4}-\\d{2}-\\d{2}$";
const TS = "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:[+-]\\d{2}:\\d{2}|Z)$";
const SHA = "^[a-f0-9]{64}$";

function ref(t) { return { $ref: t + ".schema.json" }; }
function obj(props, required) {
  return { type: "object", additionalProperties: false,
    properties: props, required: required || Object.keys(props) };
}
function str(pat) { return { type: "string", pattern: pat || undefined }; }
function enumStr(vals) { return { type: "string", enum: vals }; }
function int(minimum) { return { type: "integer", minimum: minimum === undefined ? 0 : minimum }; }

// ---- 14 bảng ch08 + 3 bổ sung -------------------------------------------
const schemas = {
  "project": obj({
    project_id: str(ID), name: str(), duration_range: str(),
    rights_tier: enumStr(["A", "B", "C"]),
    owner: str(), charter: { type: "object" },
    budget: obj({
      total_usd: int(), per_phase: { type: "object" },
      subscription_alloc_usd: int(),
    }, ["total_usd"]),
    current_phase: int(1), checkpoints: { type: "array", items: { type: "object" } },
    media_aliases: { type: "array", items: str(ID) },
  }),
  "episode": obj({
    episode_id: str(ID), project_id: str(ID), number: int(1),
    target_duration_min: int(1), deadline: str(DATE),
    paywall_marker: int(1), status: enumStr(["draft", "in_progress", "review", "published"]),
  }),
  "scene": obj({
    scene_id: str(ID), episode_id: str(ID), purpose: str(),
    duration_s: int(1), status: enumStr(["draft", "locked", "approved"]),
  }),
  "shot": obj({
    shot_id: str(ID), scene_id: str(ID),
    kind: enumStr(["character", "establishing", "no_dialogue"]),
    gen_params: { type: "object" },
    generation_runs: { type: "array", items: str(ID) },
    final_take: str(ID),
  }),
  "character": obj({
    character_id: str(ID), project_id: str(ID), description: str(),
    voice_ref: str(MEDIA), canonical_sheet_ref: str(ID),
    continuity_health: enumStr(["ok", "watch", "drift"]),
  }),
  "prompt_version": obj({
    prompt_id: str(ID), shot_id: str(ID), version: int(1),
    prompt_text: str(), constraints: { type: "object" },
    superseded_by: str(ID),
  }, ["prompt_id", "shot_id", "version", "prompt_text"]),
  "generation_run": obj({
    run_id: str(ID), shot_id: str(ID), prompt_id: str(ID),
    model: str(), model_version: str(), seed: int(),
    params: { type: "object" },
    result: obj({ path: str(MEDIA), sha256: str(SHA) }),
    cost: obj({ credits: int(), usd_est: { type: "number", minimum: 0 }, model_snapshot_id: str(ID) }),
    verdict: enumStr(["keep", "maybe", "reject"]),
    reason: str(), actor: str(), ts: str(TS),
  }),
  "review": obj({
    review_id: str(ID),
    target: obj({ table: str(), id: str(ID) }),
    checklist_results: { type: "array", items: { type: "object" } },
    score: int(), reviewer_role: str(),
    reviewer_kind: enumStr(["human", "agent"]), ts: str(TS),
  }),
  "defect": obj({
    defect_id: str(ID), description: str(),
    severity: enumStr(["BLOCKER", "MAJOR", "MINOR"]),
    status: enumStr(["open", "in_progress", "resolved", "wont_fix"]),
    run_ref: str(ID), episode_id: str(ID), actor: str(),
  }, ["defect_id", "description", "severity", "status"]),
  "license_record": obj({
    license_id: str(ID), asset_ref: str(ID),
    license_type: str(),
    scope: obj({ channels: { type: "array", items: str() }, territory: str(), until: str(DATE) }),
    source_ref: str(), recorded_by: str(), superseded_by: str(ID),
  }, ["license_id", "asset_ref", "license_type", "scope", "source_ref", "recorded_by"]),
  "approval": obj({
    approval_id: str(ID), approver_role: str(),
    approver_kind: enumStr(["human", "agent"]),
    target: obj({ table: str(), id: str(ID) }),
    ts: str(TS), result: enumStr(["approved", "rejected"]),
    evidence_ref: str(),
  }),
  "audio_take": obj({
    take_id: str(ID), character_id: str(ID),
    voice_license_ref: str(ID), script_ref: str(REPO),
    consent_evidence_ref: str(MEDIA),
    status: enumStr(["draft", "locked", "approved"]),
  }),
  "model_snapshot": obj({
    snapshot_id: str(ID), model: str(), model_version: str(),
    price: obj({ value: { type: "number", minimum: 0 },
      unit: enumStr(["usd_per_credit", "usd_month", "usd_per_video", "vnd_per_video"]) }),
    captured_on: str(DATE), source_url: str(),
    excerpt: str(), output_rights: str(),
    source_path: str(REPO), manual_price: { type: "boolean" },
    verified_by: str(), supersedes: str(ID),
  }, ["snapshot_id", "model", "price", "captured_on", "source_url", "excerpt", "source_path"]),
  "distribution_version": obj({
    version_id: str(ID), episode_id: str(ID), channel: str(),
    released_on: str(DATE), package_sha256: str(SHA),
    status: enumStr(["draft", "approved", "published", "revoked"]),
    supersedes: str(ID),
  }, ["version_id", "episode_id", "channel", "released_on", "package_sha256", "status"]),
  // ---- 3 bổ sung §5.4 ----
  "decision_log": obj({
    decision_id: str(ID), project_id: str(ID),
    kind: enumStr(["budget_raise", "model_change", "take_cap_override", "risk_accept", "method_change"]),
    decision: str(), rejected_options: { type: "array", items: str() },
    model_snapshot_id: str(ID), expected_cost_usd: { type: "number", minimum: 0 },
    review_condition: str(), decided_by: str(), ts: str(TS),
  }),
  "audit_log": obj({
    log_id: str(ID),
    event_type: enumStr(["task_assigned", "task_done", "task_blocked",
      "lock_opened", "rewrite_detected", "observe_recorded"]),
    actor: str(), ref_table: str(), ref_id: str(ID),
    detail: str(), retry_count: int(), ts: str(TS),
  }),
  "artifact": obj({
    artifact_id: str(ID),
    kind: enumStr(["beat_sheet", "script", "continuity_bible", "animatic",
      "location_plate", "palette", "edit", "subtitle_pack"]),
    episode_id: str(ID), phase: int(1), path: str(REPO), sha256: str(SHA),
    status: enumStr(["draft", "locked", "approved"]),
  }),
};

for (const name of Object.keys(schemas)) {
  const doc = { $schema: "http://json-schema.org/draft-07/schema#",
    $id: name + ".schema.json", title: name, ...schemas[name] };
  fs.writeFileSync(path.join(SCHEMA_DIR, name + ".schema.json"),
    JSON.stringify(doc, null, 2) + "\n");
}

// ---- fixtures khớp chéo ---------------------------------------------------
const fixtures = {
  "project.yaml": { project_id: "p-0001", name: "phim-thu-nghiem",
    duration_range: "60-90s", rights_tier: "A", owner: "huynv94",
    charter: { premise: "demo", budget_note: "fixture" },
    budget: { total_usd: 200, per_phase: { gd6: 120 }, subscription_alloc_usd: 0 },
    current_phase: 1, checkpoints: [], media_aliases: ["nas-a"] },
  "episode.yaml": { episode_id: "ep-0001", project_id: "p-0001", number: 1,
    target_duration_min: 1, deadline: "2026-12-31", paywall_marker: 8, status: "draft" },
  "scene.yaml": { scene_id: "sc-0001", episode_id: "ep-0001",
    purpose: "mo-dau", duration_s: 15, status: "draft" },
  "shot.yaml": { shot_id: "sh-0012", scene_id: "sc-0001",
    kind: "character", gen_params: { duration_s: 5, resolution: "1080x1920" },
    generation_runs: ["run-01jdemo0001"], final_take: "run-01jdemo0001" },
  "character.yaml": { character_id: "ch-0001", project_id: "p-0001",
    description: "nhan-vat-chinh", voice_ref: "media://nas-a/p0001/voice.wav",
    canonical_sheet_ref: "ar-0001", continuity_health: "ok" },
  "prompt-version.yaml": { prompt_id: "pv-0044", shot_id: "sh-0012", version: 1,
    prompt_text: "cinematic shot, consistent character",
    constraints: { negative: "distorted face" } },
  "generation-run.jsonl": JSON.stringify({ run_id: "run-01jdemo0001",
    shot_id: "sh-0012", prompt_id: "pv-0044", model: "kling-2.1",
    model_version: "2026-11", seed: 1234,
    params: { duration_s: 5, resolution: "1080x1920", mode: "i2v" },
    result: { path: "media://nas-a/p0001/s012-take1.mp4",
      sha256: "a".repeat(64) },
    cost: { credits: 140, usd_est: 0.56, model_snapshot_id: "ms-2026-12-05" },
    verdict: "reject", reason: "face drift", actor: "ky-su:NVH",
    ts: "2026-12-11T10:56:00+07:00" }),
  "review.yaml": { review_id: "rv-0001",
    target: { table: "shot", id: "sh-0012" },
    checklist_results: [{ item: "face-consistency", pass: true }],
    score: 60, reviewer_role: "bien-tap", reviewer_kind: "agent",
    ts: "2026-12-11T11:00:00+07:00" },
  "defect.yaml": { defect_id: "df-0001", description: "trong-sanh-take-2",
    severity: "MINOR", status: "open", run_ref: "run-01jdemo0001",
    episode_id: "ep-0001", actor: "qc-agent" },
  "license-record.yaml": { license_id: "lic-0001", asset_ref: "at-0001",
    license_type: "voice-consent", scope: { channels: ["tiktok"], territory: "VN", until: "2027-12-31" },
    source_ref: "hop-dong-001", recorded_by: "ky-su:NVH" },
  "approval.yaml": { approval_id: "ap-0001", approver_role: "dao-dien",
    approver_kind: "human", target: { table: "artifact", id: "ar-0001" },
    ts: "2026-12-11T11:05:00+07:00", result: "approved",
    evidence_ref: "vanguard.lock" },
  "audio-take.yaml": { take_id: "at-0001", character_id: "ch-0001",
    voice_license_ref: "lic-0001", script_ref: "book/manuscript/ch02-script.md",
    consent_evidence_ref: "media://nas-a/p0001/consent.wav", status: "draft" },
  "model-snapshot.yaml": { snapshot_id: "ms-2026-12-05", model: "kling-2.1",
    model_version: "2026-11",
    price: { value: 0.004, unit: "usd_per_credit" },
    captured_on: "2026-12-05", source_url: "https://example.com/pricing",
    excerpt: "\"Standard: 10 credits per 5s video\"",
    output_rights: "commercial-with-attribution",
    source_path: "catalog/snapshots/20261205/kuaishou.yaml",
    manual_price: false, verified_by: "" },
  "distribution-version.yaml": { version_id: "dv-0001", episode_id: "ep-0001",
    channel: "tiktok", released_on: "2026-12-20",
    package_sha256: "b".repeat(64), status: "draft" },
  "decision-log.yaml": { decision_id: "dl-0001", project_id: "p-0001",
    kind: "take_cap_override", decision: "hero-scene 8 take",
    rejected_options: ["doi-anh-moc"], model_snapshot_id: "ms-2026-12-05",
    expected_cost_usd: 4.5, review_condition: "sau 3 vong thu",
    decided_by: "huynv94", ts: "2026-12-11T09:00:00+07:00" },
  "audit-log.jsonl": JSON.stringify({ log_id: "al-0001",
    event_type: "task_assigned", actor: "orchestrator",
    ref_table: "shot", ref_id: "sh-0012", detail: "sinh-take",
    retry_count: 0, ts: "2026-12-11T08:00:00+07:00" }),
  "artifact.yaml": { artifact_id: "ar-0001", kind: "character_sheet_placeholder",
    episode_id: "ep-0001", phase: 3,
    path: "ledger/fixtures/artifact.yaml", sha256: "c".repeat(64),
    status: "approved" },
};
// artifact.kind enum không có character_sheet — dùng beat_sheet
fixtures["artifact.yaml"].kind = "beat_sheet";

for (const fname of Object.keys(fixtures)) {
  const val = fixtures[fname];
  const out = fname.endsWith(".jsonl") ? val + "\n"
    : (fname.endsWith(".json") ? JSON.stringify(val, null, 2) + "\n"
      : "# fixture — bản ghi mẫu hợp lệ (CI validate vào đây)\n"
        + JSON.stringify(val, null, 2) + "\n");
  fs.writeFileSync(path.join(FIXTURE_DIR, fname), out);
}

// test/schema.test.js là file tĩnh (ESM) — không sinh từ đây
console.log("OK: " + Object.keys(schemas).length + " schema, " + Object.keys(fixtures).length + " fixture");
