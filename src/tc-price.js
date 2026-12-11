// tc price — lớp lịch sử / hiện tại / truy vấn (§7.2)
// Dữ liệu giá là runtime data: thư mục snapshot + view KHÔNG nằm trong repo chính
// (override bằng TC_SNAPSHOTS_DIR / TC_VIEWS_DIR; mặc định catalog/snapshots + catalog/views).
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { rebuildPrices, snapshotsDir, snapshotsRel, viewsDir } from "./tc-validate.js";

const AGE = { green: 7, yellow: 14 };

function ageDays(dir) {
  // dir dạng YYYYMMDD → chuẩn hoá thành YYYY-MM-DD trước khi parse
  const iso = dir.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
  const d = new Date(iso + "T00:00:00Z");
  return Math.floor((Date.now() - d.getTime()) / 86400000);
}

// nhập tay (docs/gia-trich-nguyen-van.md): excerpt + verified_by: human bắt buộc
function addSnapshot(root, file) {
  const raw = fs.readFileSync(file, "utf8");
  const doc = YAML.parse(raw.replace(/^#[^\n]*\n/gm, ""));
  if (!doc || !doc.provider || !doc.captured || !Array.isArray(doc.models)) {
    console.error("✗ file thiếu provider/captured/models — xem catalog/fixtures mẫu");
    return 2;
  }
  for (const m of doc.models) {
    if (!m.price) { console.error("✗ model " + m.model + ": thiếu price"); return 2; }
    if (!m.excerpt) { console.error("✗ model " + m.model + ": thiếu excerpt (trích đoạn nguyên văn) — bị từ chối (§7.2)"); return 2; }
    if (m.verified_by !== "human") { console.error("✗ model " + m.model + ": verified_by phải là human — bị từ chối (§7.2)"); return 2; }
  }
  if (!/^\d{8}$/.test(String(doc.captured))) { console.error("✗ captured phải dạng YYYYMMDD"); return 2; }
  const dest = path.join(snapshotsDir(root), String(doc.captured), doc.provider + ".yaml");
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, raw);
  const rebuilt = rebuildPrices(root);
  const viewDir = viewsDir(root);
  fs.mkdirSync(viewDir, { recursive: true });
  fs.writeFileSync(path.join(viewDir, "prices.json"), JSON.stringify(rebuilt, null, 2) + "\n");
  console.log("✓ snapshot vào " + path.relative(root, dest) + " — view dựng lại từ " + rebuilt.models.length + " model");
  return 0;
}

export function runPrice(root, sub, arg) {
  if (sub === "add") {
    if (!arg) { console.error("dùng: tangerine price add <file.yaml> — excerpt + verified_by: human bắt buộc"); return 2; }
    return addSnapshot(root, path.resolve(root, arg));
  }
  const rebuilt = rebuildPrices(root);
  if (sub === "current") {
    const viewDir = viewsDir(root);
    fs.mkdirSync(viewDir, { recursive: true });
    fs.writeFileSync(path.join(viewDir, "prices.json"), JSON.stringify(rebuilt, null, 2) + "\n");
    const lines = ["# Giá hiện hành — view dẫn xuất từ " + snapshotsRel() + " (KHÔNG sửa tay)",
      "", "| Cờ | Model | Giá | Đơn vị | Ngày thu | Tuổi | Nguồn |",
      "|---|---|---|---|---|---|---|"];
    for (const m of rebuilt.models) {
      const age = ageDays(m.captured_dir);
      const flag = age <= AGE.green ? "🟢" : age <= AGE.yellow ? "🟡" : "🔴";
      lines.push("| " + flag + " | " + m.model + " | " + m.price + " | " + (m.unit || "?")
        + " | " + m.captured_dir + " | " + age + " ngày | " + (m.source_path || "") + " |");
    }
    lines.push("", "🔴 = quá 14 ngày — chạy `tangerine price refresh` trước khi tư vấn (§7.4 stale_price)");
    fs.writeFileSync(path.join(viewDir, "prices.md"), lines.join("\n") + "\n");
    if (process.argv.includes("--json")) console.log(JSON.stringify(rebuilt, null, 2));
    else console.log("✓ prices.json + prices.md dựng lại từ " + rebuilt.models.length + " model → " + path.relative(root, viewDir));
    return 0;
  }
  if (sub === "history") {
    if (!arg) { console.error("dùng: tangerine price history <provider-file-base>"); return 2; }
    const snapRoot = snapshotsDir(root);
    if (!fs.existsSync(snapRoot)) { console.error("✗ không có thư mục snapshot (" + snapshotsRel() + ") — xem docs/gia-trich-nguyen-van.md"); return 4; }
    for (const d of fs.readdirSync(snapRoot).sort()) {
      const f = path.join(snapRoot, d, arg + ".yaml");
      if (fs.existsSync(f)) {
        const doc = YAML.parse(fs.readFileSync(f, "utf8").replace(/^#[^\n]*\n/gm, ""));
        for (const m of (doc.models || [])) {
          console.log(d + " | " + m.model + " | " + m.price + " " + (m.unit || "?"));
        }
      }
    }
    return 0;
  }
  console.error("refresh chưa có collector — nhập tay: tangerine price add <file.yaml> (excerpt + verified_by: human bắt buộc)");
  return 2;
}
