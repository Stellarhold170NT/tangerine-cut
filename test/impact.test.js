// test/impact.test.js — kiểm thử tangerine impact (đồ thị phụ thuộc & stale check)
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";
import { fileURLToPath } from "node:url";
import { analyzeImpact } from "../src/tc-impact.js";
import { buildContextPack } from "../src/tc-context.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("impact từ st-ch0001-dry trên fixtures truy vết qua scene_handoff tới sh-0012 và generation_run", () => {
  const report = analyzeImpact(ROOT, "st-ch0001-dry", { fixtures: true });
  assert.ok(report);
  assert.equal(report.target_table, "asset_state");
  const ids = report.affected.map((a) => a.id);
  assert.ok(ids.includes("ho-ep0001-open"));
  assert.ok(ids.includes("sh-0012"));
  assert.ok(ids.includes("run-01jdemo0001"));
});

test("impact đánh dấu STALE khi creative_hash của shot khác với stored_creative_hash", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tc-impact-"));
  const write = (rel, obj) => {
    const full = path.join(dir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, YAML.stringify(obj));
  };
  write("scene/sc-0001.yaml", { scene_id: "sc-0001", episode_id: "ep-0001", purpose: "lot", duration_s: 20, status: "approved" });
  write("asset_state/st-suv.yaml", {
    state_id: "st-suv", project_id: "p-0001", asset_kind: "vehicle", asset_ref: "veh-suv",
    label: "suv-trai", description: "xe dau huong trai", starts_at_scene: "sc-0001",
    attributes: { vehicle_facing: "left" }, status: "approved",
  });
  write("shot/sh-0001.yaml", {
    shot_id: "sh-0001", scene_id: "sc-0001", kind: "establishing", framing: "wide",
    active_state_ids: ["st-suv"], gen_params: { duration_s: 5 }, generation_runs: [], final_take: "run-0001",
  });

  // Lưu creative_hash ban đầu vào shot
  const initialHash = buildContextPack(ROOT, "sh-0001", { onlyDir: dir }).creative_hash;
  write("shot/sh-0001.yaml", {
    shot_id: "sh-0001", scene_id: "sc-0001", kind: "establishing", framing: "wide",
    active_state_ids: ["st-suv"], gen_params: { duration_s: 5, creative_hash: initialHash },
    generation_runs: [], final_take: "run-0001",
  });

  const okReport = analyzeImpact(ROOT, "st-suv", { onlyDir: dir });
  assert.equal(okReport.stale_shots, 0);
  assert.equal(okReport.affected.find((a) => a.id === "sh-0001").freshness, "UP_TO_DATE");

  // Đổi thuộc tính của st-suv → shot lập tức thành STALE
  write("asset_state/st-suv.yaml", {
    state_id: "st-suv", project_id: "p-0001", asset_kind: "vehicle", asset_ref: "veh-suv",
    label: "suv-phai", description: "xe dau huong phai", starts_at_scene: "sc-0001",
    attributes: { vehicle_facing: "right" }, status: "approved",
  });

  const staleReport = analyzeImpact(ROOT, "st-suv", { onlyDir: dir });
  assert.equal(staleReport.stale_shots, 1);
  assert.equal(staleReport.affected.find((a) => a.id === "sh-0001").freshness, "STALE");
});
