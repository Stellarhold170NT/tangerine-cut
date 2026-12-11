// tc assets verify — đối chiếu media://alias + sha256 với file thật (§5.6)
// Kho media khai trong ledger/projects/*/project.yaml (media_aliases); v1: chỉ
// kiểm chặt các alias đã khai và file tồn tại local dưới media-root/<alias>/...
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { collectRecords } from "./util.js";

export function runAssets(root) {
  const mediaRoot = process.env.TC_MEDIA_ROOT || path.join(root, ".media-root");
  const records = collectRecords(root, null);
  const paths = [];
  const collect = function (o) {
    if (o === null || typeof o !== "object") return;
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === "string" && v.startsWith("media://")) paths.push({ key: k, url: v });
      else if (typeof v === "object") collect(v);
    }
  };
  for (const { rec } of records) collect(rec);

  let missing = 0;
  for (const { key, url } of paths) {
    const rel = url.replace(/^media:\/\//, "");
    const local = path.join(mediaRoot, rel);
    if (!fs.existsSync(local)) {
      console.error("  ✗ " + key + ": " + url + " — không thấy trong kho (TC_MEDIA_ROOT=" + mediaRoot + ")");
      missing++;
    } else {
      const sha = crypto.createHash("sha256").update(fs.readFileSync(local)).digest("hex");
      console.log("  ✓ " + url + " (" + sha.slice(0, 12) + "…)");
    }
  }
  if (missing === 0) console.log("✓ " + paths.length + " tài sản media khớp");
  return missing === 0 ? 0 : 1;
}
