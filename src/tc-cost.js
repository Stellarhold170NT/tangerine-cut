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
  const mode = opts.mode || null;
  const resolution = opts.resolution || null;
  if (!model || !qty) {
    console.error("dùng: tangerine cost guard <model> <số-lượng> [--mode <chế-độ>] [--resolution <độ-phân-giải>]");
    return 2;
  }
  const prices = rebuildPrices(root);
  const m = prices.models.find(function (x) { return x.model === model; });
  if (!m) {
    console.log("deny — không có snapshot giá cho model " + model
      + ". Thu giá trước: `tangerine price add` (collector `tangerine price refresh` — M4, chưa có), không đoán (§7.1)");
    return 1;
  }
  const age = Math.floor((Date.now() - new Date(m.captured_dir.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3") + "T00:00:00Z").getTime()) / 86400000);
  if (age > 7) {
    console.log("stale_price — giá " + m.model + " đã " + age + " ngày (>7). Quét lại trước khi tư vấn (§7.4)");
    return 1;
  }

  let unitPrice = Number(typeof m.price === "object" ? m.price.value : m.price);
  let unit = typeof m.price === "object" ? m.price.unit : (m.unit || "");
  let isUsd = /^usd/i.test(unit) || typeof m.normalized_usd === "number";
  let usdRate = /^usd/i.test(unit) ? unitPrice : (typeof m.normalized_usd === "number" ? m.normalized_usd : null);
  let nonUsdCurrency = /token/i.test(unit) ? "token" : (/credit/i.test(unit) && !/^usd/i.test(unit) ? "credit" : null);

  if (mode || resolution) {
    const rules = Array.isArray(m.pricing_rules) ? m.pricing_rules : [];
    const matched = rules.find(function (r) {
      const okMode = !mode || String(r.mode || "").toLowerCase() === mode.toLowerCase();
      const okRes = !resolution || String(r.resolution || "").toLowerCase() === resolution.toLowerCase();
      return okMode && okRes;
    });
    if (!matched) {
      console.log("deny — chưa có quy tắc giá cho cấu hình " + model
        + " (mode=" + (mode || "*") + ", resolution=" + (resolution || "*")
        + "). Đo giá thật và nhập qua tangerine price add trước (fail closed)");
      return 1;
    }
    if (typeof matched.usd_per_unit === "number") {
      unitPrice = matched.usd_per_unit;
      usdRate = matched.usd_per_unit;
      unit = "usd_" + (matched.billing_basis || "unit");
      isUsd = true;
      nonUsdCurrency = null;
    } else if (typeof matched.tokens_per_unit === "number") {
      unitPrice = matched.tokens_per_unit;
      usdRate = null;
      unit = "tokens_" + (matched.billing_basis || "unit");
      isUsd = false;
      nonUsdCurrency = "token";
    } else if (typeof matched.credits_per_unit === "number") {
      unitPrice = matched.credits_per_unit;
      usdRate = null;
      unit = "credits_" + (matched.billing_basis || "unit");
      isUsd = false;
      nonUsdCurrency = "credit";
    }
  }

  const budget = readBudget(root);
  if (!isUsd || usdRate == null) {
    const estUnits = unitPrice * qty;
    const label = nonUsdCurrency || unit || "unit";
    if (budget != null) {
      console.log("needs_approval — ước tính " + estUnits + " " + label + " (" + unitPrice + " "
        + unit + " × " + qty + ") nhưng thiếu tỷ giá quy đổi sang USD để kiểm trần dự án "
        + budget + " USD. Bổ sung usd_per_unit / normalized_usd qua tangerine price add");
      return 1;
    }
    console.log("allow — ước tính " + estUnits + " " + label + " (" + unitPrice + " "
      + unit + " × " + qty + ", chưa có tỷ giá USD), giá thu " + m.captured_dir + " (" + age + " ngày)");
    return 0;
  }

  const estUsd = usdRate * qty;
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
  console.log("allow — ước tính " + estUsd.toFixed(2) + " USD (" + usdRate + " "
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
