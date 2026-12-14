// tangerine context pack — chiếu gói ngữ cảnh sạch tối thiểu cho đúng 1 shot (học context_projection)
import crypto from "node:crypto";
import path from "node:path";
import { collectRecords } from "./util.js";

function sortKeys(v) {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === "object") {
    const out = {};
    for (const k of Object.keys(v).sort()) out[k] = sortKeys(v[k]);
    return out;
  }
  return v;
}

export function canonicalHash(obj) {
  const json = JSON.stringify(sortKeys(obj));
  return crypto.createHash("sha256").update(json).digest("hex").slice(0, 16);
}

export function loadLedgerRecords(root, opts = {}) {
  if (opts.onlyDir) return collectRecords(root, opts.onlyDir);
  if (opts.fixtures) return collectRecords(root, path.join(root, "test", "fixtures", "ledger"));
  return collectRecords(root, null);
}

const TIGHT_FRAMINGS = new Set(["closeup", "extreme_closeup", "cowboy", "insert"]);

export function buildContextPack(root, shotId, opts = {}) {
  const records = opts.records || loadLedgerRecords(root, opts);
  const byTable = new Map();
  for (const r of records) {
    if (!byTable.has(r.table)) byTable.set(r.table, []);
    byTable.get(r.table).push(r.rec);
  }
  const getList = function (t) { return byTable.get(t) || []; };
  const byId = function (t, field) {
    const m = new Map();
    for (const r of getList(t)) if (r[field]) m.set(r[field], r);
    return m;
  };

  const shots = byId("shot", "shot_id");
  const shot = shots.get(shotId);
  if (!shot) return null;

  const scenes = byId("scene", "scene_id");
  const episodes = byId("episode", "episode_id");
  const projects = byId("project", "project_id");
  const states = byId("asset_state", "state_id");
  const artifacts = byId("artifact", "artifact_id");
  const characters = byId("character", "character_id");

  const scene = scenes.get(shot.scene_id) || null;
  const episode = scene ? (episodes.get(scene.episode_id) || null) : null;
  const project = episode ? (projects.get(episode.project_id) || null) : null;

  // Handoff đi vào scene hiện tại
  const incomingHandoffs = getList("scene_handoff").filter(function (h) {
    return h.to_scene_id === shot.scene_id;
  });

  // Hợp nhất spatial_locks & master_shot_ref
  const spatialLocks = {};
  let masterShotRef = null;
  let endFrameRef = null;
  const inheritedStateIds = [];
  for (const h of incomingHandoffs) {
    Object.assign(spatialLocks, h.spatial_locks || {});
    if (h.master_shot_ref) masterShotRef = h.master_shot_ref;
    if (h.end_frame_ref) endFrameRef = h.end_frame_ref;
    for (const sid of (h.active_state_ids || [])) inheritedStateIds.push(sid);
  }

  // Hợp nhất active_state_ids (explicit + inherited), lọc excluded_scenes
  const seenState = new Set();
  const orderedIds = [...(shot.active_state_ids || []), ...inheritedStateIds];
  const activeStates = [];
  const warnings = [];
  const refArtifactIds = new Set(shot.reference_artifact_ids || []);

  for (const sid of orderedIds) {
    if (seenState.has(sid)) continue;
    seenState.add(sid);
    const st = states.get(sid);
    if (!st) {
      warnings.push("Thiếu bản ghi asset_state: " + sid);
      continue;
    }
    if (Array.isArray(st.excluded_scenes) && st.excluded_scenes.includes(shot.scene_id)) {
      continue;
    }
    // Dựng chuỗi phả hệ (root -> ... -> self)
    const lineage = [];
    const visited = new Set();
    let cur = st;
    while (cur && !visited.has(cur.state_id)) {
      visited.add(cur.state_id);
      lineage.unshift(cur.state_id);
      cur = cur.parent_state_id ? states.get(cur.parent_state_id) : null;
    }
    if (shot.framing && TIGHT_FRAMINGS.has(shot.framing) && st.asset_kind === "location" && st.reference_framing === "wide") {
      warnings.push("ReferenceConflict: shot cận cảnh (" + shot.framing + ") không nên gắn location góc rộng (" + sid + ")");
    }
    if (st.reference_artifact_ref) refArtifactIds.add(st.reference_artifact_ref);
    activeStates.push({
      state_id: st.state_id,
      asset_kind: st.asset_kind,
      asset_ref: st.asset_ref,
      label: st.label,
      description: st.description,
      attributes: st.attributes || {},
      reference_artifact_ref: st.reference_artifact_ref || null,
      reference_framing: st.reference_framing || null,
      status: st.status,
      lineage,
      character: st.asset_kind === "character" ? (characters.get(st.asset_ref) || null) : null,
    });
  }

  if (masterShotRef && artifacts.has(masterShotRef)) refArtifactIds.add(masterShotRef);

  const referenceArtifacts = [...refArtifactIds].map(function (aid) {
    const a = artifacts.get(aid);
    return a
      ? { artifact_id: a.artifact_id, kind: a.kind, path: a.path, sha256: a.sha256, status: a.status }
      : { artifact_id: aid, missing: true };
  });

  // Prompt mới nhất & defect đang mở của shot
  const prompts = getList("prompt_version").filter(function (p) { return p.shot_id === shot.shot_id; });
  prompts.sort(function (a, b) { return (b.version || 0) - (a.version || 0); });
  const latestPrompt = prompts[0] || null;

  const runSet = new Set(shot.generation_runs || []);
  const openDefects = getList("defect").filter(function (d) {
    return (d.status === "open" || d.status === "in_progress") && runSet.has(d.run_ref);
  });

  const hashPayload = {
    shot_id: shot.shot_id,
    scene_id: shot.scene_id,
    kind: shot.kind,
    framing: shot.framing || null,
    active_states: activeStates.map(function (s) {
      return {
        state_id: s.state_id,
        attributes: s.attributes,
        reference_artifact_ref: s.reference_artifact_ref,
        reference_framing: s.reference_framing,
      };
    }),
    spatial_locks: spatialLocks,
    master_shot_ref: masterShotRef,
    reference_artifact_ids: [...refArtifactIds].sort(),
  };

  return {
    shot_id: shot.shot_id,
    creative_hash: canonicalHash(hashPayload),
    project_id: project ? project.project_id : null,
    episode_id: episode ? episode.episode_id : null,
    scene: scene ? { scene_id: scene.scene_id, purpose: scene.purpose, status: scene.status } : null,
    shot: {
      shot_id: shot.shot_id,
      kind: shot.kind,
      framing: shot.framing || null,
      gen_params: shot.gen_params || {},
      stored_creative_hash: (shot.gen_params && shot.gen_params.creative_hash) || null,
    },
    handoff: {
      handoff_ids: incomingHandoffs.map(function (h) { return h.handoff_id; }),
      master_shot_ref: masterShotRef,
      end_frame_ref: endFrameRef,
      spatial_locks: spatialLocks,
    },
    active_states: activeStates,
    reference_artifacts: referenceArtifacts,
    latest_prompt: latestPrompt ? { prompt_id: latestPrompt.prompt_id, version: latestPrompt.version, text: latestPrompt.text } : null,
    open_defects: openDefects.map(function (d) { return { defect_id: d.defect_id, severity: d.severity, description: d.description }; }),
    warnings,
  };
}

export function formatContextPackMarkdown(pack) {
  const lines = [];
  lines.push("# Context Pack: `" + pack.shot_id + "`");
  lines.push("- **creative_hash:** `" + pack.creative_hash + "`" + (pack.shot.stored_creative_hash && pack.shot.stored_creative_hash !== pack.creative_hash ? " (STALE vs stored `" + pack.shot.stored_creative_hash + "`)" : ""));
  lines.push("- **Scene / Framing:** `" + (pack.scene ? pack.scene.scene_id : "?") + "` · kind=`" + pack.shot.kind + "` · framing=`" + (pack.shot.framing || "unspecified") + "`");
  if (pack.handoff.master_shot_ref || pack.handoff.end_frame_ref) {
    lines.push("- **Master Shot / End Frame:** master=`" + (pack.handoff.master_shot_ref || "none") + "` · end_frame=`" + (pack.handoff.end_frame_ref || "none") + "`");
  }
  const lockEntries = Object.entries(pack.handoff.spatial_locks || {});
  if (lockEntries.length > 0) {
    lines.push("\n## Spatial Locks (SceneHandoff)");
    for (const [k, v] of lockEntries) lines.push("- **" + k + ":** " + v);
  }
  lines.push("\n## Active AssetStates (" + pack.active_states.length + ")");
  if (pack.active_states.length === 0) {
    lines.push("- *(chưa gắn AssetState nào)*");
  } else {
    for (const st of pack.active_states) {
      lines.push("- **`" + st.state_id + "` (" + st.asset_kind + ":" + st.asset_ref + ")** — " + st.label + ": " + st.description);
      const attrs = Object.entries(st.attributes || {});
      if (attrs.length > 0) lines.push("  - attributes: " + attrs.map(function ([k, v]) { return k + "=" + v; }).join(", "));
      if (st.lineage.length > 1) lines.push("  - lineage: " + st.lineage.join(" -> "));
      if (st.reference_artifact_ref) lines.push("  - ref_artifact: `" + st.reference_artifact_ref + "` (" + (st.reference_framing || "?") + ")");
    }
  }
  if (pack.reference_artifacts.length > 0) {
    lines.push("\n## Reference Artifacts");
    for (const a of pack.reference_artifacts) {
      lines.push("- `" + a.artifact_id + "`" + (a.missing ? " (MISSING)" : " [" + a.status + "] " + a.path));
    }
  }
  if (pack.open_defects.length > 0) {
    lines.push("\n## Open Defects (" + pack.open_defects.length + ")");
    for (const d of pack.open_defects) lines.push("- [" + d.severity + "] `" + d.defect_id + "`: " + d.description);
  }
  if (pack.warnings.length > 0) {
    lines.push("\n## Warnings");
    for (const w of pack.warnings) lines.push("- ⚠ " + w);
  }
  return lines.join("\n");
}

export function runContextPack(root, shotId, opts = {}) {
  if (!shotId) {
    console.error("dùng: tangerine context pack <shot_id> [--json] [--fixtures]");
    return 2;
  }
  const pack = buildContextPack(root, shotId, opts);
  if (!pack) {
    console.error("✗ không tìm thấy shot: " + shotId);
    return 1;
  }
  if (opts.json) {
    console.log(JSON.stringify(pack, null, 2));
  } else {
    console.log(formatContextPackMarkdown(pack));
  }
  return 0;
}
