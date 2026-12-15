// tangerine edit — cầu nối opt-in cho bàn dựng Diffusion Studio (edits/<ep>/ + .media-root/<proj>/edits/)
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import YAML from "yaml";
import { loadLedgerRecords } from "./tc-context.js";
import { runLedgerAdd } from "./tc-ledger.js";

export function hasDapi() {
  try {
    execFileSync("dapi", ["--version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function sha256File(filePath) {
  const hash = crypto.createHash("sha256");
  hash.update(fs.readFileSync(filePath));
  return hash.digest("hex");
}

function sanitizeId(raw) {
  return String(raw || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function buildEditScaffold(root, episodeId, opts = {}) {
  const records = opts.records || loadLedgerRecords(root, opts);
  const episodes = records.filter(function (r) { return r.table === "episode" && r.rec.episode_id === episodeId; });
  if (episodes.length === 0) return null;
  const ep = episodes[0].rec;

  const approvedArtifacts = records
    .filter(function (r) {
      return r.table === "artifact" && r.rec.episode_id === episodeId && r.rec.status === "approved";
    })
    .map(function (r) {
      return {
        id: r.rec.artifact_id,
        kind: r.rec.kind,
        phase: r.rec.phase,
        path: r.rec.path,
        sha256: r.rec.sha256,
      };
    });

  const assetsManifest = {
    version: 1,
    episode_id: ep.episode_id,
    project_id: ep.project_id,
    media_root: "../../.media-root",
    render_output_dir: "../../.media-root/" + ep.project_id + "/edits",
    approved_artifacts: approvedArtifacts,
  };

  const timelineJsx = [
    "// Diffusion Studio opt-in timeline — " + ep.episode_id + " (" + ep.project_id + ")",
    "// Chi luu file van ban tai edits/" + ep.episode_id + "/; file render MP4 xuat vao .media-root/" + ep.project_id + "/edits/",
    "export const meta = {",
    "  episodeId: " + JSON.stringify(ep.episode_id) + ",",
    "  projectId: " + JSON.stringify(ep.project_id) + ",",
    "  width: 720,",
    "  height: 1280,",
    "  fps: 30,",
    "};",
    "",
    "export default function Timeline() {",
    "  return (",
    "    <Composition width={720} height={1280} fps={30}>",
    "      {/* Them <Video />, <Image />, <Audio /> tu assets.yml */}",
    "    </Composition>",
    "  );",
    "}",
    "",
  ].join("\n");

  return { episode: ep, assetsManifest, timelineJsx };
}

export function runEditInit(root, episodeId, opts = {}) {
  if (!episodeId) {
    console.error("dùng: tangerine edit init <episode_id> [--force] [--fixtures]");
    return 2;
  }
  const scaffold = buildEditScaffold(root, episodeId, opts);
  if (!scaffold) {
    console.error("✗ không tìm thấy episode trong sổ cái: " + episodeId);
    return 1;
  }
  const baseRoot = opts.outRoot ? path.resolve(opts.outRoot) : root;
  const editDir = path.join(baseRoot, "edits", episodeId);
  const assetsFile = path.join(editDir, "assets.yml");
  const timelineFile = path.join(editDir, "timeline.jsx");

  fs.mkdirSync(editDir, { recursive: true });
  fs.writeFileSync(assetsFile, YAML.stringify(scaffold.assetsManifest));

  let createdTimeline = false;
  if (!fs.existsSync(timelineFile) || opts.force) {
    fs.writeFileSync(timelineFile, scaffold.timelineJsx);
    createdTimeline = true;
  }

  const renderDir = path.join(baseRoot, ".media-root", scaffold.episode.project_id, "edits");
  fs.mkdirSync(renderDir, { recursive: true });

  console.log("✓ khởi tạo bàn dựng opt-in tại " + path.relative(baseRoot, editDir));
  console.log("  assets.yml: " + scaffold.assetsManifest.approved_artifacts.length + " artifact approved");
  console.log("  timeline.jsx: " + (createdTimeline ? "đã tạo mới" : "giữ nguyên bản hiện có (dùng --force để ghi đè)"));
  console.log("  thư mục xuất MP4: " + path.relative(baseRoot, renderDir));
  return 0;
}

export function runEditOpen(root, episodeId, opts = {}) {
  if (!episodeId) {
    console.error("dùng: tangerine edit open <episode_id>");
    return 2;
  }
  const baseRoot = opts.outRoot ? path.resolve(opts.outRoot) : root;
  const editDir = path.join(baseRoot, "edits", episodeId);
  const timelineFile = path.join(editDir, "timeline.jsx");
  if (!fs.existsSync(timelineFile)) {
    console.error("✗ chưa có bàn dựng " + path.relative(baseRoot, timelineFile) + " — chạy `tangerine edit init " + episodeId + "` trước");
    return 1;
  }
  if (!hasDapi()) {
    console.error("✗ chưa cài CLI `dapi` của Diffusion Studio (tính năng opt-in). Cài tại https://github.com/diffusionstudio/editor hoặc tiếp tục dựng bằng FFmpeg/NLE ngoài.");
    return 1;
  }
  execFileSync("dapi", ["open", editDir], { stdio: "inherit" });
  execFileSync("dapi", ["mount", timelineFile], { stdio: "inherit" });
  return 0;
}

export function runEditCommit(root, episodeId, fileArg, opts = {}) {
  if (!episodeId || !fileArg) {
    console.error("dùng: tangerine edit commit <episode_id> <file.mp4> [--phase 4|7] [--id <artifact_id>]");
    return 2;
  }
  const srcPath = path.resolve(root, fileArg);
  if (!fs.existsSync(srcPath)) {
    console.error("✗ không tìm thấy file render: " + srcPath);
    return 1;
  }
  const records = loadLedgerRecords(root, opts);
  const epRec = records.find(function (r) { return r.table === "episode" && r.rec.episode_id === episodeId; });
  if (!epRec) {
    console.error("✗ không tìm thấy episode trong sổ cái: " + episodeId);
    return 1;
  }
  const projectId = epRec.rec.project_id;
  const phase = Number(opts.phase || 7);
  if (phase !== 4 && phase !== 7) {
    console.error("✗ --phase chỉ chấp nhận 4 (animatic) hoặc 7 (edit)");
    return 2;
  }

  // Nếu có bàn dựng Diffusion Studio và đã cài dapi, chạy dapi check fail-closed
  const editDir = path.join(root, "edits", episodeId);
  if (fs.existsSync(editDir) && hasDapi()) {
    try {
      execFileSync("dapi", ["check"], { cwd: editDir, stdio: "inherit" });
    } catch {
      console.error("✗ `dapi check` báo lỗi timeline (black-frame gap hoặc media hỏng) — sửa trước khi chốt vào sổ cái");
      return 1;
    }
  }

  const destDir = path.join(root, ".media-root", projectId, "edits");
  fs.mkdirSync(destDir, { recursive: true });
  const baseName = path.basename(srcPath).replace(/[^a-zA-Z0-9._-]+/g, "_");
  const destPath = path.join(destDir, baseName);
  if (path.resolve(srcPath) !== path.resolve(destPath)) {
    fs.copyFileSync(srcPath, destPath);
  }

  const digest = sha256File(destPath);
  const relMediaPath = projectId + "/edits/" + baseName;
  const artId = opts.id || sanitizeId("art-" + episodeId + "-gd" + phase + "-" + path.basename(baseName, path.extname(baseName)));

  const rec = {
    artifact_id: artId,
    kind: phase === 4 ? "animatic" : "edit",
    episode_id: episodeId,
    phase,
    path: relMediaPath,
    sha256: digest,
    status: "draft",
  };

  const tmpFile = path.join(os.tmpdir(), "tc-edit-" + Date.now() + ".yaml");
  try {
    fs.writeFileSync(tmpFile, YAML.stringify(rec));
    const code = runLedgerAdd(root, "artifact", tmpFile, projectId);
    if (code === 0) {
      console.log("  → Đã lưu bản render tại .media-root/" + relMediaPath + " (status=draft; cần người thật ký Approval ở Cổng 2/Cổng 1)");
    }
    return code;
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}
