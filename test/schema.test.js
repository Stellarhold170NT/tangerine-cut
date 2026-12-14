// test/schema.test.js — chạy: node --test
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";
import { parse as parseYAML } from "yaml";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const ajv = new Ajv({ allErrors: true, strict: false });
const schemaFiles = fs.readdirSync(path.join(ROOT, "ledger/schema"));
for (const f of schemaFiles) {
  ajv.addSchema(JSON.parse(fs.readFileSync(path.join(ROOT, "ledger/schema", f), "utf8")));
}

const TABLE_BY_FILE = {
  "project.yaml": "project", "episode.yaml": "episode", "scene.yaml": "scene",
  "shot.yaml": "shot", "character.yaml": "character",
  "prompt-version.yaml": "prompt_version", "generation-run.jsonl": "generation_run",
  "review.yaml": "review", "defect.yaml": "defect",
  "license-record.yaml": "license_record", "approval.yaml": "approval",
  "audio-take.yaml": "audio_take", "model-snapshot.yaml": "model_snapshot",
  "distribution-version.yaml": "distribution_version",
  "decision-log.yaml": "decision_log", "audit-log.jsonl": "audit_log",
  "artifact.yaml": "artifact", "asset-state.yaml": "asset_state",
  "scene-handoff.yaml": "scene_handoff",
};

test("đúng 19 schema (14 bảng ch08 + 5 bổ sung)", () => {
  assert.equal(schemaFiles.length, 19);
});

function stripComments(raw) { return raw.replace(/^#[^\n]*\n/gm, ""); }

test("mọi fixture khớp schema", () => {
  const dir = path.join(ROOT, "test/fixtures/ledger");
  for (const [fname, table] of Object.entries(TABLE_BY_FILE)) {
    const validate = ajv.getSchema(table + ".schema.json");
    assert.ok(validate, "schema tồn tại: " + table);
    const raw = fs.readFileSync(path.join(dir, fname), "utf8");
    const records = fname.endsWith(".jsonl")
      ? raw.trim().split("\n").map((l) => JSON.parse(l))
      : [parseYAML(stripComments(raw))];
    for (const r of records) {
      const ok = validate(r);
      assert.ok(ok, fname + ": " + JSON.stringify(validate.errors));
    }
  }
});

test("generation_run khớp chéo shot/prompt/model_snapshot", () => {
  const dir = path.join(ROOT, "test/fixtures/ledger");
  const run = JSON.parse(fs.readFileSync(path.join(dir, "generation-run.jsonl"), "utf8"));
  const shot = parseYAML(stripComments(fs.readFileSync(path.join(dir, "shot.yaml"), "utf8")));
  const ms = parseYAML(stripComments(fs.readFileSync(path.join(dir, "model-snapshot.yaml"), "utf8")));
  assert.equal(run.shot_id, shot.shot_id);
  assert.ok(shot.generation_runs.includes(run.run_id));
  assert.equal(run.cost.model_snapshot_id, ms.snapshot_id);
});

test("media path chỉ media://alias — cấm path tuyệt đối", () => {
  const dir = path.join(ROOT, "test/fixtures/ledger");
  const gen = JSON.parse(fs.readFileSync(path.join(dir, "generation-run.jsonl"), "utf8"));
  assert.ok(gen.result.path.startsWith("media://"));
  assert.doesNotMatch(gen.result.path, /^\//);
});
