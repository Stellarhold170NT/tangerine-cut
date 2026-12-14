// tangerine qc sample — kiểm tra kỹ thuật cục bộ (ffprobe/ffmpeg) + cắt contact sheet + checklist AssetState cho tc-kiem-tra
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { buildContextPack } from "./tc-context.js";

const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const VIDEO_EXT = new Set([".mp4", ".mov", ".mkv", ".webm", ".avi"]);
const AUDIO_EXT = new Set([".wav", ".mp3", ".m4a", ".aac", ".flac", ".ogg"]);

export function detectMediaKind(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (IMAGE_EXT.has(ext)) return "image";
  if (VIDEO_EXT.has(ext)) return "video";
  if (AUDIO_EXT.has(ext)) return "audio";
  return "unknown";
}

export function parseRatio(ratioStr) {
  const m = /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/.exec(String(ratioStr || "9:16").trim());
  if (!m) return 9 / 16;
  return Number(m[1]) / Number(m[2]);
}

export function probeMedia(filePath) {
  try {
    const out = execFileSync("ffprobe", [
      "-v", "error",
      "-show_format",
      "-show_streams",
      "-of", "json",
      filePath,
    ], { encoding: "utf8" });
    return { ok: true, data: JSON.parse(out) };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
}

export function evaluateTechChecks(kind, probeData, opts = {}) {
  const checks = [];
  const streams = (probeData && Array.isArray(probeData.streams)) ? probeData.streams : [];
  const format = (probeData && probeData.format) ? probeData.format : {};
  const vStream = streams.find(function (s) { return s.codec_type === "video"; }) || null;
  const aStream = streams.find(function (s) { return s.codec_type === "audio"; }) || null;
  const duration = Number(format.duration || (vStream && vStream.duration) || (aStream && aStream.duration) || 0);

  if (kind === "image" || kind === "video") {
    const w = vStream ? Number(vStream.width || 0) : 0;
    const h = vStream ? Number(vStream.height || 0) : 0;
    const expectedRatioStr = opts.ratio || "9:16";
    const expected = parseRatio(expectedRatioStr);
    const actual = h > 0 ? (w / h) : 0;
    const ratioOk = actual > 0 && Math.abs(actual - expected) / expected <= 0.08;
    checks.push({
      id: "aspect_ratio",
      pass: ratioOk,
      severity: ratioOk ? "OK" : "BLOCKER",
      detail: w + "x" + h + " (actual=" + actual.toFixed(3) + ", expected " + expectedRatioStr + "=" + expected.toFixed(3) + ")",
    });
    const minEdge = Math.min(w, h);
    const resOk = minEdge >= (opts.minShortEdge || 512);
    checks.push({
      id: "min_resolution",
      pass: resOk,
      severity: resOk ? "OK" : "MAJOR",
      detail: "short_edge=" + minEdge + "px (min=" + (opts.minShortEdge || 512) + "px)",
    });
  }

  if (kind === "video" || kind === "audio") {
    const durOk = duration >= 2.0;
    checks.push({
      id: "min_duration_2s",
      pass: durOk,
      severity: durOk ? "OK" : "BLOCKER",
      detail: "duration=" + duration.toFixed(2) + "s (Dreamina/Seedance yêu cầu >= 2.00s)",
    });
  }

  return {
    checks,
    meta: {
      width: vStream ? Number(vStream.width || 0) : null,
      height: vStream ? Number(vStream.height || 0) : null,
      duration_s: Number.isFinite(duration) && duration > 0 ? Number(duration.toFixed(3)) : null,
      has_audio: Boolean(aStream),
    },
  };
}

function generateSampleVisual(kind, mediaPath, outDir, meta, masterPath) {
  fs.mkdirSync(outDir, { recursive: true });
  const outImg = path.join(outDir, kind === "video" ? "contact_sheet.jpg" : "sample_compare.jpg");

  if (kind === "video") {
    const dur = meta.duration_s || 4;
    const fps = Math.max(0.2, 6 / Math.max(dur, 1));
    execFileSync("ffmpeg", [
      "-y", "-v", "error",
      "-i", mediaPath,
      "-vf", "fps=" + fps.toFixed(4) + ",scale=480:-2,tile=3x2:padding=4:margin=4",
      "-frames:v", "1",
      outImg,
    ]);
    return outImg;
  }

  if (kind === "image" && masterPath && fs.existsSync(masterPath)) {
    execFileSync("ffmpeg", [
      "-y", "-v", "error",
      "-i", masterPath,
      "-i", mediaPath,
      "-filter_complex", "[0:v]scale=-2:720[m];[1:v]scale=-2:720[c];[m][c]hstack=inputs=2",
      outImg,
    ]);
    return outImg;
  }

  if (kind === "image") {
    execFileSync("ffmpeg", [
      "-y", "-v", "error",
      "-i", mediaPath,
      "-vf", "scale=720:-2",
      outImg,
    ]);
    return outImg;
  }

  return null;
}

export function buildQcChecklist(pack) {
  const items = [];
  if (!pack) return items;
  for (const [k, v] of Object.entries(pack.handoff.spatial_locks || {})) {
    items.push({ source: "scene_handoff", check: k, expected: String(v) });
  }
  for (const st of (pack.active_states || [])) {
    items.push({ source: "asset_state:" + st.state_id, check: st.asset_kind + ":" + st.asset_ref, expected: st.label + " — " + st.description });
    for (const [k, v] of Object.entries(st.attributes || {})) {
      items.push({ source: "asset_state:" + st.state_id, check: k, expected: String(v) });
    }
  }
  return items;
}

export function runQcSample(root, mediaArg, opts = {}) {
  if (!mediaArg) {
    console.error("dùng: tangerine qc sample <media> [--shot <shot_id>] [--master <imgPath>] [--ratio 9:16] [--out <dir>] [--json] [--fixtures]");
    return 2;
  }
  const mediaPath = path.resolve(root, mediaArg);
  if (!fs.existsSync(mediaPath)) {
    console.error("✗ không tìm thấy file media: " + mediaPath);
    return 1;
  }
  const kind = detectMediaKind(mediaPath);
  if (kind === "unknown") {
    console.error("✗ định dạng media chưa hỗ trợ: " + path.extname(mediaPath));
    return 2;
  }

  const probe = probeMedia(mediaPath);
  if (!probe.ok) {
    console.error("✗ ffprobe lỗi hoặc chưa cài ffmpeg/ffprobe: " + probe.error);
    return 1;
  }

  const { checks, meta } = evaluateTechChecks(kind, probe.data, opts);
  const stem = path.basename(mediaPath, path.extname(mediaPath));
  const outDir = opts.out ? path.resolve(root, opts.out) : path.join(root, ".qc-samples", stem);
  const masterPath = opts.master ? path.resolve(root, opts.master) : null;

  let sampleImage = null;
  if (kind === "video" || kind === "image") {
    try {
      sampleImage = generateSampleVisual(kind, mediaPath, outDir, meta, masterPath);
    } catch (e) {
      checks.push({ id: "sample_render", pass: false, severity: "MAJOR", detail: "ffmpeg lỗi: " + String(e && e.message ? e.message : e) });
    }
  } else {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const pack = opts.shot ? buildContextPack(root, opts.shot, opts) : null;
  const checklist = buildQcChecklist(pack);

  const report = {
    media: mediaPath,
    kind,
    meta,
    tech_checks: checks,
    has_blocker: checks.some(function (c) { return !c.pass && c.severity === "BLOCKER"; }),
    sample_image: sampleImage,
    shot_id: opts.shot || null,
    creative_hash: pack ? pack.creative_hash : null,
    visual_checklist: checklist,
  };

  fs.writeFileSync(path.join(outDir, "checklist.json"), JSON.stringify(report, null, 2));

  const mdLines = [
    "# QC Sample Packet: `" + stem + "`",
    "- **Media:** `" + mediaPath + "` (" + kind + ")",
    sampleImage ? "- **Sample image (đọc 1 tấm này bằng VLM `tc-kiem-tra`):** `" + sampleImage + "`" : "- **Sample image:** *(audio-only)*",
    pack ? "- **Shot / creative_hash:** `" + pack.shot_id + "` / `" + pack.creative_hash + "`" : null,
    "\n## Automated Tech Checks",
    ...checks.map(function (c) { return "- [" + (c.pass ? "PASS" : c.severity) + "] `" + c.id + "`: " + c.detail; }),
  ].filter(Boolean);

  if (checklist.length > 0) {
    mdLines.push("\n## Visual Checklist (từ AssetState & SceneHandoff)");
    for (const item of checklist) {
      mdLines.push("- [ ] **" + item.check + "** (" + item.source + "): " + item.expected);
    }
  }
  const mdPath = path.join(outDir, "checklist.md");
  fs.writeFileSync(mdPath, mdLines.join("\n") + "\n");

  if (opts.json) {
    console.log(JSON.stringify({ ...report, checklist_md: mdPath }, null, 2));
  } else {
    console.log(mdLines.join("\n"));
    console.log("\n→ Đã xuất gói QC tại: " + outDir);
  }
  return report.has_blocker ? 1 : 0;
}
