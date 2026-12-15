// test/edit.test.js — kiểm thử cầu nối opt-in tangerine edit (Diffusion Studio)
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";
import { fileURLToPath } from "node:url";
import { buildEditScaffold, runEditInit, runEditOpen } from "../src/tc-edit.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("buildEditScaffold lọc đúng artifact approved và không dùng đường dẫn tuyệt đối", () => {
  const sc = buildEditScaffold(ROOT, "ep-0001", { fixtures: true });
  assert.ok(sc);
  assert.equal(sc.episode.project_id, "p-0001");
  assert.equal(sc.assetsManifest.media_root, "../../.media-root");
  assert.equal(sc.assetsManifest.render_output_dir, "../../.media-root/p-0001/edits");
  assert.ok(sc.assetsManifest.approved_artifacts.length >= 1);
  for (const a of sc.assetsManifest.approved_artifacts) {
    assert.doesNotMatch(a.path, /^\/|^[A-Za-z]:\\/);
  }
});

test("runEditInit tạo edits/<ep>/assets.yml + timeline.jsx và không ghi đè timeline hiện có", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tc-edit-init-"));
  const code1 = runEditInit(ROOT, "ep-0001", { fixtures: true, outRoot: tmp });
  assert.equal(code1, 0);

  const assetsPath = path.join(tmp, "edits", "ep-0001", "assets.yml");
  const timelinePath = path.join(tmp, "edits", "ep-0001", "timeline.jsx");
  const renderDir = path.join(tmp, ".media-root", "p-0001", "edits");
  assert.ok(fs.existsSync(assetsPath));
  assert.ok(fs.existsSync(timelinePath));
  assert.ok(fs.existsSync(renderDir));

  const parsed = YAML.parse(fs.readFileSync(assetsPath, "utf8"));
  assert.equal(parsed.episode_id, "ep-0001");

  // Bảo vệ không ghi đè timeline người dùng đã sửa
  fs.writeFileSync(timelinePath, "// custom user edit\n");
  const code2 = runEditInit(ROOT, "ep-0001", { fixtures: true, outRoot: tmp });
  assert.equal(code2, 0);
  assert.equal(fs.readFileSync(timelinePath, "utf8"), "// custom user edit\n");
});

test("runEditOpen fail-closed khi chưa khởi tạo bàn dựng", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tc-edit-open-"));
  const code = runEditOpen(ROOT, "ep-0001", { outRoot: tmp });
  assert.equal(code, 1);
});

test("runEditInit trả lỗi 1 khi episode không tồn tại", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tc-edit-missing-"));
  const code = runEditInit(ROOT, "ep-khong-ton-tai", { fixtures: true, outRoot: tmp });
  assert.equal(code, 1);
});
