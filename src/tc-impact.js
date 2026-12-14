// tangerine impact — truy vết đồ thị phụ thuộc & phát hiện shot bị cũ (stale) theo creative_hash
import { buildContextPack, loadLedgerRecords } from "./tc-context.js";

const ID_FIELDS = {
  project: "project_id", episode: "episode_id", scene: "scene_id",
  shot: "shot_id", character: "character_id", prompt_version: "prompt_id",
  generation_run: "run_id", review: "review_id", defect: "defect_id",
  license_record: "license_id", approval: "approval_id", audio_take: "take_id",
  model_snapshot: "snapshot_id", distribution_version: "version_id",
  decision_log: "decision_id", audit_log: "log_id", artifact: "artifact_id",
  asset_state: "state_id", scene_handoff: "handoff_id",
};

export function analyzeImpact(root, targetId, opts = {}) {
  const records = opts.records || loadLedgerRecords(root, opts);
  const nodes = new Map(); // id -> { table, id, rec }
  const edges = new Map(); // fromId -> Array<{ to, relation }>
  const addEdge = function (from, to, relation) {
    if (!from || !to || from === to) return;
    if (!edges.has(from)) edges.set(from, []);
    edges.get(from).push({ to, relation });
  };

  const shotsByScene = new Map();
  for (const { table, rec } of records) {
    const idField = ID_FIELDS[table];
    const id = idField ? rec[idField] : null;
    if (id) nodes.set(id, { table, id, rec });
    if (table === "shot" && rec.scene_id && rec.shot_id) {
      if (!shotsByScene.has(rec.scene_id)) shotsByScene.set(rec.scene_id, []);
      shotsByScene.get(rec.scene_id).push(rec.shot_id);
    }
  }

  for (const { table, rec } of records) {
    if (table === "character" && rec.canonical_sheet_ref) {
      addEdge(rec.canonical_sheet_ref, rec.character_id, "canonical_sheet_ref");
    }
    if (table === "asset_state") {
      if (rec.asset_ref) addEdge(rec.asset_ref, rec.state_id, "asset_ref");
      if (rec.parent_state_id) addEdge(rec.parent_state_id, rec.state_id, "parent_state_id");
      if (rec.reference_artifact_ref) addEdge(rec.reference_artifact_ref, rec.state_id, "reference_artifact_ref");
    }
    if (table === "scene_handoff") {
      if (rec.from_scene_id) addEdge(rec.from_scene_id, rec.handoff_id, "from_scene_id");
      if (rec.master_shot_ref) addEdge(rec.master_shot_ref, rec.handoff_id, "master_shot_ref");
      for (const sid of (rec.active_state_ids || [])) {
        addEdge(sid, rec.handoff_id, "handoff.active_state");
      }
      for (const shotId of (shotsByScene.get(rec.to_scene_id) || [])) {
        addEdge(rec.handoff_id, shotId, "handoff->scene_shot");
      }
    }
    if (table === "shot") {
      if (rec.scene_id) addEdge(rec.scene_id, rec.shot_id, "scene_id");
      for (const sid of (rec.active_state_ids || [])) addEdge(sid, rec.shot_id, "shot.active_state");
      for (const aid of (rec.reference_artifact_ids || [])) addEdge(aid, rec.shot_id, "shot.reference_artifact");
    }
    if (table === "prompt_version" && rec.shot_id) {
      addEdge(rec.shot_id, rec.prompt_id, "prompt_for_shot");
    }
    if (table === "generation_run") {
      if (rec.shot_id) addEdge(rec.shot_id, rec.run_id, "run_for_shot");
      if (rec.prompt_id) addEdge(rec.prompt_id, rec.run_id, "run_for_prompt");
    }
    if (table === "audio_take" && rec.character_id) {
      addEdge(rec.character_id, rec.take_id, "voice_for_character");
    }
  }

  const rootNode = nodes.get(targetId) || null;
  if (!rootNode && !edges.has(targetId)) return null;

  // BFS truy vết ảnh hưởng xuôi
  const visited = new Set([targetId]);
  const queue = [{ id: targetId, depth: 0 }];
  const affected = [];

  while (queue.length > 0) {
    const cur = queue.shift();
    for (const edge of (edges.get(cur.id) || [])) {
      if (visited.has(edge.to)) continue;
      visited.add(edge.to);
      const info = nodes.get(edge.to) || { table: "unknown", id: edge.to, rec: null };
      const item = {
        id: edge.to,
        table: info.table,
        depth: cur.depth + 1,
        via: cur.id,
        relation: edge.relation,
      };
      if (info.table === "shot") {
        const pack = buildContextPack(root, edge.to, { records });
        if (pack) {
          item.creative_hash = pack.creative_hash;
          item.stored_creative_hash = pack.shot.stored_creative_hash;
          item.freshness = pack.shot.stored_creative_hash
            ? (pack.shot.stored_creative_hash === pack.creative_hash ? "UP_TO_DATE" : "STALE")
            : "NEEDS_CHECK";
        }
      }
      affected.push(item);
      queue.push({ id: edge.to, depth: cur.depth + 1 });
    }
  }

  const affectedShots = affected.filter(function (a) { return a.table === "shot"; });
  return {
    target_id: targetId,
    target_table: rootNode ? rootNode.table : "external_ref",
    total_affected: affected.length,
    affected_shots: affectedShots.length,
    stale_shots: affectedShots.filter(function (s) { return s.freshness === "STALE"; }).length,
    affected,
  };
}

export function runImpact(root, targetId, opts = {}) {
  if (!targetId) {
    console.error("dùng: tangerine impact <id> [--json] [--fixtures]");
    return 2;
  }
  const report = analyzeImpact(root, targetId, opts);
  if (!report) {
    console.error("✗ không tìm thấy đối tượng trong sổ cái: " + targetId);
    return 1;
  }
  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
    return 0;
  }
  console.log("# Impact Analysis: `" + report.target_id + "` (" + report.target_table + ")");
  console.log("- Tổng phụ thuộc bị ảnh hưởng: **" + report.total_affected + "** (shots: **" + report.affected_shots + "**, stale: **" + report.stale_shots + "**)\n");
  if (report.affected.length === 0) {
    console.log("✓ Không có bản ghi phụ thuộc nào bị ảnh hưởng.");
    return 0;
  }
  console.log("| Depth | Bảng | ID | Qua | Quan hệ | Trạng thái |");
  console.log("|---|---|---|---|---|---|");
  for (const a of report.affected) {
    const status = a.freshness ? (a.freshness + " (`" + a.creative_hash + "`)") : "—";
    console.log("| " + a.depth + " | " + a.table + " | `" + a.id + "` | `" + a.via + "` | " + a.relation + " | " + status + " |");
  }
  return 0;
}
