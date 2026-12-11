// tc price — lớp lịch sử / hiện tại / truy vấn (§7.2)
// Dữ liệu giá là runtime data: thư mục snapshot + view KHÔNG nằm trong repo chính
// (override bằng TC_SNAPSHOTS_DIR / TC_VIEWS_DIR; mặc định catalog/snapshots + catalog/views).
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { collectAllSnapshots, rebuildPrices, snapshotsDir, snapshotsRel, viewsDir } from "./tc-validate.js";
import { syncMirror } from "./tc-index.js";
import { resolveAsset } from "./util.js";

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
    console.error("✗ file thiếu provider/captured/models — xem test/fixtures/catalog mẫu");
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
  runPrice(root, "current");
  syncMirror(root, { quiet: true });
  console.log("✓ snapshot vào " + path.relative(root, dest) + " — view và db.sqlite đã đồng bộ (" + rebuilt.models.length + " model)");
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
    const allSnaps = collectAllSnapshots(root);
    const byModel = new Map();
    for (const s of allSnaps) {
      if (!byModel.has(s.model)) byModel.set(s.model, []);
      byModel.get(s.model).push(s);
    }
    const meta = new Map();
    const modelsPath = resolveAsset(root, "catalog", "models.yaml");
    if (fs.existsSync(modelsPath)) {
      const mdoc = YAML.parse(fs.readFileSync(modelsPath, "utf8").replace(/^#[^\n]*\n/gm, ""));
      for (const item of (mdoc && Array.isArray(mdoc.models) ? mdoc.models : [])) meta.set(item.id, item);
    }
    const lines = [
      "# Giá hiện hành — trạng thái mới nhất (dựng từ " + snapshotsRel() + ", không sửa tay)",
      "",
      "| Cờ | Model | Nhóm | Nhà cung cấp | Giá | Quy đổi USD | Biến động | Quyền thương mại | Ngày thu | Tuổi | Nguồn |",
      "|---|---|---|---|---|---|---|---|---|---|---|",
    ];
    for (const m of rebuilt.models) {
      const age = ageDays(m.captured_dir);
      const flag = age <= AGE.green ? "🟢" : age <= AGE.yellow ? "🟡" : "🔴";
      const list = (byModel.get(m.model) || []).sort(function (a, b) { return a.captured_dir.localeCompare(b.captured_dir); });
      const prev = list.length >= 2 ? list[list.length - 2] : null;
      const norm = typeof m.normalized_usd === "number" ? m.normalized_usd : Number(m.price);
      const normUnit = m.normalized_unit || m.unit || "?";
      const prevNorm = prev ? (typeof prev.normalized_usd === "number" ? prev.normalized_usd : Number(prev.price)) : null;
      const delta = prevNorm && prevNorm > 0 ? (((norm - prevNorm) / prevNorm) * 100).toFixed(1) + "%" : "—";
      const cat = (meta.get(m.model) && meta.get(m.model).category) || "-";
      const rights = m.output_rights || (meta.get(m.model) && meta.get(m.model).output_rights) || "-";
      lines.push(
        "| " + flag + " | " + m.model + " | " + cat + " | " + (m.provider || "-")
        + " | " + m.price + " " + (m.unit || "?")
        + " | " + norm + " " + normUnit
        + " | " + delta
        + " | " + rights
        + " | " + m.captured_dir + " | " + age + " ngày | " + (m.source_path || "") + " |"
      );
    }
    const ruleLines = [];
    for (const m of rebuilt.models) {
      for (const r of (Array.isArray(m.pricing_rules) ? m.pricing_rules : [])) {
        const amt = typeof r.tokens_per_unit === "number" ? r.tokens_per_unit + " token"
          : (typeof r.credits_per_unit === "number" ? r.credits_per_unit + " credit" : "-");
        ruleLines.push(
          "| " + (m.provider || "-") + " | " + m.model + " | " + (r.mode || "-")
          + " | " + (r.resolution || "-") + " | " + (r.quality || "-")
          + " | " + (r.with_audio ? "Có" : "Không")
          + " | " + (r.billing_basis || "-")
          + " | " + amt
          + " | " + (r.usd_per_unit ?? "-")
          + " | " + (r.duration_range_sec || "-")
          + " | " + (r.max_batch_count ?? "-") + " |"
        );
      }
    }
    if (ruleLines.length) {
      lines.push(
        "",
        "## Ma trận tính token/credit và USD theo cấu hình (`pricing_rules`)",
        "",
        "| Nhà cung cấp | Model | Chế độ | Độ phân giải | Chất lượng | Âm thanh | Cách tính | Token/Credit mỗi đơn vị | USD/đơn vị | Thời lượng (s) | Lô tối đa |",
        "|---|---|---|---|---|---|---|---|---|---|---|",
        ...ruleLines
      );
    }
    lines.push("", "Cờ tuổi giá: `🟢` ≤ 7 ngày · `🟡` 8–14 ngày (`stale_price`) · `🔴` > 14 ngày — chạy `tangerine price refresh` hoặc `tangerine price add` trước khi tư vấn.");
    fs.writeFileSync(path.join(viewDir, "prices.md"), lines.join("\n") + "\n");
    syncMirror(root, { quiet: true });
    if (process.argv.includes("--json")) console.log(JSON.stringify(rebuilt, null, 2));
    else console.log("✓ prices.json + prices.md dựng lại từ " + rebuilt.models.length + " model → " + path.relative(root, viewDir));
    return 0;
  }
  if (sub === "compare") {
    const all = collectAllSnapshots(root);
    const meta = new Map();
    const modelsPath = resolveAsset(root, "catalog", "models.yaml");
    if (fs.existsSync(modelsPath)) {
      const mdoc = YAML.parse(fs.readFileSync(modelsPath, "utf8").replace(/^#[^\n]*\n/gm, ""));
      for (const m of (mdoc && Array.isArray(mdoc.models) ? mdoc.models : [])) meta.set(m.id, m);
    }
    const byModel = new Map();
    for (const row of all) {
      if (!byModel.has(row.model)) byModel.set(row.model, []);
      byModel.get(row.model).push(row);
    }
    const rows = [];
    for (const [model, list] of byModel.entries()) {
      list.sort(function (a, b) { return a.captured_dir.localeCompare(b.captured_dir); });
      const latest = list[list.length - 1];
      const prev = list.length >= 2 ? list[list.length - 2] : null;
      const cat = (meta.get(model) && meta.get(model).category) || "-";
      if (arg && cat !== arg) continue;
      const norm = typeof latest.normalized_usd === "number" ? latest.normalized_usd : Number(latest.price);
      const prevNorm = prev ? (typeof prev.normalized_usd === "number" ? prev.normalized_usd : Number(prev.price)) : null;
      const delta = prevNorm && prevNorm > 0 ? (((norm - prevNorm) / prevNorm) * 100).toFixed(1) + "%" : "—";
      const age = ageDays(latest.captured_dir);
      const flag = age <= AGE.green ? "🟢" : age <= AGE.yellow ? "🟡" : "🔴";
      rows.push({
        flag,
        model,
        category: cat,
        provider: latest.provider || "-",
        norm,
        unit: latest.normalized_unit || latest.unit || "?",
        delta,
        captured: latest.captured_dir,
        age,
      });
    }
    rows.sort(function (a, b) { return a.unit.localeCompare(b.unit) || a.norm - b.norm; });
    console.log("| Cờ | Model | Nhóm | Nhà cung cấp | Giá quy đổi | Đơn vị | Biến động | Ngày thu |");
    console.log("|---|---|---|---|---|---|---|---|");
    for (const r of rows) {
      console.log("| " + r.flag + " | " + r.model + " | " + r.category + " | " + r.provider
        + " | " + r.norm + " | " + r.unit + " | " + r.delta + " | " + r.captured + " (" + r.age + "d) |");
    }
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
