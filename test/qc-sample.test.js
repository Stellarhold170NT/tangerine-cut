// test/qc-sample.test.js — kiểm thử tangerine qc sample
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { evaluateTechChecks, buildQcChecklist, runQcSample } from "../src/tc-qc.js";
import { buildContextPack } from "../src/tc-context.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function hasFfmpeg() {
  try { execFileSync("ffmpeg", ["-version"], { stdio: "ignore" }); return true; }
  catch { return false; }
}

test("evaluateTechChecks bắt ảnh xoay ngang 16:9 là BLOCKER khi kỳ vọng 9:16", () => {
  const res = evaluateTechChecks("image", {
    streams: [{ codec_type: "video", width: 1920, height: 1080 }],
    format: {},
  }, { ratio: "9:16" });
  const ratioCheck = res.checks.find((c) => c.id === "aspect_ratio");
  assert.equal(ratioCheck.pass, false);
  assert.equal(ratioCheck.severity, "BLOCKER");
});

test("evaluateTechChecks bắt audio < 2.0s là BLOCKER (lỗi Seedance/Dreamina)", () => {
  const res = evaluateTechChecks("audio", {
    streams: [{ codec_type: "audio", duration: "1.45" }],
    format: { duration: "1.45" },
  });
  const durCheck = res.checks.find((c) => c.id === "min_duration_2s");
  assert.equal(durCheck.pass, false);
  assert.equal(durCheck.severity, "BLOCKER");
});

test("buildQcChecklist rút đủ spatial_locks và AssetState attributes từ context pack", () => {
  const pack = buildContextPack(ROOT, "sh-0012", { fixtures: true });
  const items = buildQcChecklist(pack);
  assert.ok(items.some((i) => i.check === "vehicle_facing" && i.expected === "left"));
  assert.ok(items.some((i) => i.check === "prop_scale" && i.expected === "compact 25cm pouch"));
});

test("runQcSample tạo contact sheet + checklist.md trên ảnh 9:16 thật (khi có ffmpeg)", (t) => {
  if (!hasFfmpeg()) { t.skip("không có ffmpeg trên máy"); return; }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tc-qc-"));
  const img916 = path.join(tmp, "shot_ok.png");
  const master = path.join(tmp, "master.png");
  const outDir = path.join(tmp, "out");

  execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "lavfi", "-i", "color=c=blue:s=576x1024:d=1", "-frames:v", "1", img916]);
  execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "lavfi", "-i", "color=c=red:s=576x1024:d=1", "-frames:v", "1", master]);

  const code = runQcSample(ROOT, img916, { shot: "sh-0012", master, ratio: "9:16", out: outDir, fixtures: true, json: true });
  assert.equal(code, 0);
  assert.ok(fs.existsSync(path.join(outDir, "sample_compare.jpg")));
  assert.ok(fs.existsSync(path.join(outDir, "checklist.json")));
  assert.ok(fs.existsSync(path.join(outDir, "checklist.md")));
});
