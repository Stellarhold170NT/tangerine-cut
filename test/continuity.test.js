// test/continuity.test.js — kiểm định AssetState, SceneHandoff và ReferenceConflict
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";
import { fileURLToPath } from "node:url";
import { runValidate } from "../src/tc-validate.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function makeBaseLedger(extraFiles = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tc-continuity-"));
  const base = {
    "project/p-0001.yaml": {
      project_id: "p-0001", name: "test-proj", duration_range: "60-90s",
      rights_tier: "A", owner: "director",
      charter: { premise: "demo", budget_note: "test" },
      budget: { total_usd: 100, per_phase: { gd6: 60 }, subscription_alloc_usd: 0 },
      current_phase: 3, checkpoints: [], media_aliases: ["nas"],
    },
    "episode/ep-0001.yaml": {
      episode_id: "ep-0001", project_id: "p-0001", number: 1,
      target_duration_min: 2, deadline: "2026-12-31", paywall_marker: 10, status: "draft",
    },
    "scene/sc-0001.yaml": {
      scene_id: "sc-0001", episode_id: "ep-0001", purpose: "bai-xe", duration_s: 30, status: "approved",
    },
    "scene/sc-0002.yaml": {
      scene_id: "sc-0002", episode_id: "ep-0001", purpose: "doi-thoai", duration_s: 30, status: "draft",
    },
    "artifact/ar-0001.yaml": {
      artifact_id: "ar-0001", kind: "location_plate", episode_id: "ep-0001",
      phase: 3, path: "ledger/fixtures/master.png",
      sha256: "a".repeat(64), status: "approved",
    },
    "shot/sh-0001.yaml": {
      shot_id: "sh-0001", scene_id: "sc-0001", kind: "character",
      framing: "medium", gen_params: { duration_s: 5 },
      generation_runs: [], final_take: "run-0001",
    },
    ...extraFiles,
  };
  for (const [rel, obj] of Object.entries(base)) {
    const full = path.join(dir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, YAML.stringify(obj));
  }
  return dir;
}

test("AssetState + SceneHandoff hợp lệ đi qua validate", () => {
  const dir = makeBaseLedger({
    "asset_state/st-suv-left.yaml": {
      state_id: "st-suv-left", project_id: "p-0001", asset_kind: "vehicle",
      asset_ref: "veh-suv", label: "suv-huong-trai", description: "SUV dau huong trai",
      parent_state_id: null, starts_at_scene: "sc-0001", ends_at_scene: null,
      attributes: { vehicle_facing: "left" }, reference_artifact_ref: "ar-0001",
      reference_framing: "wide", status: "approved",
    },
    "scene_handoff/ho-01-02.yaml": {
      handoff_id: "ho-01-02", episode_id: "ep-0001", from_scene_id: "sc-0001",
      to_scene_id: "sc-0002", master_shot_ref: "ar-0001",
      active_state_ids: ["st-suv-left"],
      spatial_locks: { vehicle_facing: "left", subject_order: "female-left, male-right" },
      status: "approved",
    },
  });
  const code = runValidate(ROOT, { onlyDir: dir });
  assert.equal(code, 0);
});

test("chặn vòng lặp phả hệ asset_state", () => {
  const dir = makeBaseLedger({
    "asset_state/st-a.yaml": {
      state_id: "st-a", project_id: "p-0001", asset_kind: "character",
      asset_ref: "ch-0001", label: "a", description: "state a",
      parent_state_id: "st-b", starts_at_scene: "sc-0001",
      attributes: {}, status: "draft",
    },
    "asset_state/st-b.yaml": {
      state_id: "st-b", project_id: "p-0001", asset_kind: "character",
      asset_ref: "ch-0001", label: "b", description: "state b",
      parent_state_id: "st-a", starts_at_scene: "sc-0001",
      attributes: {}, status: "draft",
    },
  });
  const code = runValidate(ROOT, { onlyDir: dir });
  assert.equal(code, 4);
});

test("chặn ReferenceConflict: shot cận cảnh gắn location góc rộng", () => {
  const dir = makeBaseLedger({
    "asset_state/st-loc-wide.yaml": {
      state_id: "st-loc-wide", project_id: "p-0001", asset_kind: "location",
      asset_ref: "loc-lot", label: "bai-xe-rong", description: "toan canh bai xe",
      starts_at_scene: "sc-0001", attributes: {},
      reference_artifact_ref: "ar-0001", reference_framing: "wide", status: "approved",
    },
    "shot/sh-0002.yaml": {
      shot_id: "sh-0002", scene_id: "sc-0001", kind: "character",
      framing: "closeup", active_state_ids: ["st-loc-wide"],
      gen_params: { duration_s: 4 }, generation_runs: [], final_take: "run-0002",
    },
  });
  const code = runValidate(ROOT, { onlyDir: dir });
  assert.equal(code, 4);
});

test("chặn ReferenceConflict: 2 trạng thái cùng asset mâu thuẫn hướng xe", () => {
  const dir = makeBaseLedger({
    "asset_state/st-suv-left.yaml": {
      state_id: "st-suv-left", project_id: "p-0001", asset_kind: "vehicle",
      asset_ref: "veh-suv", label: "trai", description: "xe huong trai",
      starts_at_scene: "sc-0001", attributes: { vehicle_facing: "left" }, status: "approved",
    },
    "asset_state/st-suv-right.yaml": {
      state_id: "st-suv-right", project_id: "p-0001", asset_kind: "vehicle",
      asset_ref: "veh-suv", label: "phai", description: "xe huong phai",
      starts_at_scene: "sc-0001", attributes: { vehicle_facing: "right" }, status: "approved",
    },
    "shot/sh-0003.yaml": {
      shot_id: "sh-0003", scene_id: "sc-0001", kind: "establishing",
      framing: "wide", active_state_ids: ["st-suv-left", "st-suv-right"],
      gen_params: { duration_s: 4 }, generation_runs: [], final_take: "run-0003",
    },
  });
  const code = runValidate(ROOT, { onlyDir: dir });
  assert.equal(code, 4);
});

test("chặn shot dùng AssetState đang loại trừ scene hiện tại", () => {
  const dir = makeBaseLedger({
    "asset_state/st-pouch.yaml": {
      state_id: "st-pouch", project_id: "p-0001", asset_kind: "prop",
      asset_ref: "prop-pouch", label: "tui-25cm", description: "tui do an 25cm",
      starts_at_scene: "sc-0001", excluded_scenes: ["sc-0002"],
      attributes: { prop_scale: "25cm" }, status: "approved",
    },
    "shot/sh-0004.yaml": {
      shot_id: "sh-0004", scene_id: "sc-0002", kind: "character",
      framing: "cowboy", active_state_ids: ["st-pouch"],
      gen_params: { duration_s: 4 }, generation_runs: [], final_take: "run-0004",
    },
  });
  const code = runValidate(ROOT, { onlyDir: dir });
  assert.equal(code, 4);
});
