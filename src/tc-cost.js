// tc cost guard — cổng ngân sách §7.4
// allow | needs_approval | deny | stale_price
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { rebuildPrices } from "./tc-validate.js";
import { collectRecords } from "./util.js";

export function runCostStats(root) {
  const records = collectRecords(root, null);
  const snapModel = new Map();
  for (const { table, rec } of records) {
    if (table === "model_snapshot" && rec.snapshot_id) snapModel.set(rec.snapshot_id, rec.model || rec.snapshot_id);
  }
  const agg = new Map();
  for (const { table, rec } of records) {
    if (table !== "generation_run") continue;
    const model = snapModel.get(rec.model_snapshot_id) || rec.model_snapshot_id || "unknown";
    if (!agg.has(model)) agg.set(model, { runs: 0, keep: 0, reject: 0, totalUsd: 0, wastedUsd: 0 });
    const a = agg.get(model);
    const usd = rec.cost && typeof rec.cost.usd === "number" ? rec.cost.usd : (typeof rec.cost_usd === "number" ? rec.cost_usd : 0);
    a.runs++;
    a.totalUsd += usd;
    if (rec.verdict === "keep") a.keep++;
    if (rec.verdict === "reject") { a.reject++; a.wastedUsd += usd; }
  }
  console.log("| Model | Tổng runs | Keep | Reject | Yield (%) | Tổng USD | Lãng phí USD |");
  console.log("|---|---|---|---|---|---|---|");
  for (const [model, a] of agg.entries()) {
    const yieldPct = a.runs > 0 ? ((a.keep / a.runs) * 100).toFixed(1) : "0.0";
    console.log("| " + model + " | " + a.runs + " | " + a.keep + " | " + a.reject
      + " | " + yieldPct + "% | " + a.totalUsd.toFixed(4) + " | " + a.wastedUsd.toFixed(4) + " |");
  }
  return 0;
}

export function runCost(root, opts) {
  const model = opts.model;
  const qty = Number(opts.qty || "0");
  if (!model || !qty) {
    console.error("dùng: tangerine cost guard <model> <số-lượng>");
    return 2;
  }
  const prices = rebuildPrices(root);
  const m = prices.models.find(function (x) { return x.model === model; });
  if (!m) {
    console.log("deny — không có snapshot giá cho model " + model
      + ". Thu giá trước (tangerine price refresh / price add), không đoán (§7.1)");
    return 1;
  }
  const age = Math.floor((Date.now() - new Date(m.captured_dir.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3") + "T00:00:00Z").getTime()) / 86400000);
  if (age > 7) {
    console.log("stale_price — giá " + m.model + " đã " + age + " ngày (>7). Quét lại trước khi tư vấn (§7.4)");
    return 1;
  }
  // snapshot ghi price là số + unit; chấp nhận cả dạng object {value, unit}
  const price = Number(typeof m.price === "object" ? m.price.value : m.price);
  const unit = typeof m.price === "object" ? m.price.unit : m.unit;
  // ngân sách: đọc Project đầu tiên trong ledger (v1: một phim đang chạy)
  const budget = readBudget(root);
  const estUsd = price * qty;
  if (budget != null && estUsd > budget) {
    console.log("deny — ước tính " + estUsd.toFixed(2) + " USD vượt trần dự án " + budget
      + " USD. Người phải ghi DecisionLog nâng trần (§6.3 cổng ngân sách)");
    return 1;
  }
  if (budget != null && estUsd > budget * 0.8) {
    console.log("needs_approval — ước tính " + estUsd.toFixed(2) + " USD > 80% trần " + budget
      + " USD. Cần người duyệt");
    return 1;
  }
  console.log("allow — ước tính " + estUsd.toFixed(2) + " USD (" + price + " "
    + unit + " × " + qty + "), giá thu " + m.captured_dir + " (" + age + " ngày)");
  return 0;
}

function readBudget(root) {
  const projRoot = path.join(root, "ledger", "projects");
  if (!fs.existsSync(projRoot)) return null;
  for (const p of fs.readdirSync(projRoot)) {
    const f = path.join(projRoot, p, "project", "project.yaml");
    if (fs.existsSync(f)) {
      try {
        const doc = YAML.parse(fs.readFileSync(f, "utf8").replace(/^#[^\n]*\n/gm, ""));
        if (doc && doc.budget && doc.budget.total_usd != null) return doc.budget.total_usd;
      } catch { /* ignore */ }
    }
  }
  return null;
}
