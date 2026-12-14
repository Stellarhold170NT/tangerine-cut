// test/context-pack.test.js — kiểm thử tangerine context pack
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";
import { fileURLToPath } from "node:url";
import { buildContextPack, formatContextPackMarkdown } from "../src/tc-context.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("context pack trên fixtures trả đủ handoff, active_states và creative_hash ổn định", () => {
  const p1 = buildContextPack(ROOT, "sh-0012", { fixtures: true });
  const p2 = buildContextPack(ROOT, "sh-0012", { fixtures: true });
  assert.ok(p1);
  assert.equal(p1.shot_id, "sh-0012");
  assert.equal(p1.creative_hash, p2.creative_hash);
  assert.equal(p1.creative_hash.length, 16);
  assert.equal(p1.handoff.spatial_locks.vehicle_facing, "left");
  assert.equal(p1.active_states.length, 1);
  assert.equal(p1.active_states[0].state_id, "st-ch0001-dry");

  const md = formatContextPackMarkdown(p1);
  assert.match(md, /Context Pack: `sh-0012`/);
  assert.match(md, /vehicle_facing:\*\* left/);
  assert.match(md, /st-ch0001-dry/);
});

test("context pack giữ phả hệ lineage và đổi creative_hash khi sửa attribute", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tc-ctx-"));
  const write = (rel, obj) => {
    const full = path.join(dir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, YAML.stringify(obj));
  };
  write("scene/sc-0001.yaml", { scene_id: "sc-0001", episode_id: "ep-0001", purpose: "lot", duration_s: 20, status: "approved" });
  write("asset_state/st-root.yaml", {
    state_id: "st-root", project_id: "p-0001", asset_kind: "character", asset_ref: "ch-0001",
    label: "kho", description: "ao kho", parent_state_id: null, starts_at_scene: "sc-0001",
    attributes: { wardrobe: "dry" }, status: "approved",
  });
  write("asset_state/st-wet.yaml", {
    state_id: "st-wet", project_id: "p-0001", asset_kind: "character", asset_ref: "ch-0001",
    label: "uot", description: "ao uot", parent_state_id: "st-root", starts_at_scene: "sc-0001",
    attributes: { wardrobe: "wet" }, status: "approved",
  });
  write("shot/sh-0001.yaml", {
    shot_id: "sh-0001", scene_id: "sc-0001", kind: "character", framing: "cowboy",
    active_state_ids: ["st-wet"], gen_params: { duration_s: 5 }, generation_runs: [], final_take: "run-0001",
  });

  const before = buildContextPack(ROOT, "sh-0001", { onlyDir: dir });
  assert.deepEqual(before.active_states[0].lineage, ["st-root", "st-wet"]);

  write("asset_state/st-wet.yaml", {
    state_id: "st-wet", project_id: "p-0001", asset_kind: "character", asset_ref: "ch-0001",
    label: "uot", description: "ao uot", parent_state_id: "st-root", starts_at_scene: "sc-0001",
    attributes: { wardrobe: "wet-torn" }, status: "approved",
  });
  const after = buildContextPack(ROOT, "sh-0001", { onlyDir: dir });
  assert.notEqual(before.creative_hash, after.creative_hash);
});

test("context pack trả null khi shot không tồn tại", () => {
  assert.equal(buildContextPack(ROOT, "sh-khong-ton-tai", { fixtures: true }), null);
});
