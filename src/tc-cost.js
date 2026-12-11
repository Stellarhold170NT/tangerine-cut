// tc cost guard — cổng ngân sách §7.4
// allow | needs_approval | deny | stale_price
import fs from "node:fs";
import path from "node:path";
import { rebuildPrices } from "./tc-validate.js";

export function runCost(root, opts) {
  const model = opts.model;
  const qty = Number(opts.qty || "0");
  if (!model || !qty) {
    console.error("dùng: tc cost guard <model> <số-lượng>");
    return 2;
  }
  const prices = rebuildPrices(root);
  const m = prices.models.find(function (x) { return x.model === model; });
  if (!m) {
    console.log("deny — không có snapshot giá cho model " + model
      + ". Thu giá trước (tc price refresh / price add), không đoán (§7.1)");
    return 1;
  }
  const age = Math.floor((Date.now() - new Date(m.captured_dir.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3") + "T00:00:00Z").getTime()) / 86400000);
  if (age > 7) {
    console.log("stale_price — giá " + m.model + " đã " + age + " ngày (>7). Quét lại trước khi tư vấn (§7.4)");
    return 1;
  }
  // ngân sách: đọc Project đầu tiên trong ledger (v1: một phim đang chạy)
  const budget = readBudget(root);
  const estUsd = m.price.value * (m.price.unit === "usd_per_credit" ? qty : qty);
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
  console.log("allow — ước tính " + estUsd.toFixed(2) + " USD (" + m.price.value + " "
    + m.price.unit + " × " + qty + "), giá thu " + m.captured_dir + " (" + age + " ngày)");
  return 0;
}

function readBudget(root) {
  const projRoot = path.join(root, "ledger", "projects");
  if (!fs.existsSync(projRoot)) return null;
  for (const p of fs.readdirSync(projRoot)) {
    const f = path.join(projRoot, p, "project", "project.yaml");
    if (fs.existsSync(f)) {
      try {
        const YAML = y();
        const doc = YAML.parse(fs.readFileSync(f, "utf8").replace(/^#[^\n]*\n/gm, ""));
        if (doc && doc.budget && doc.budget.total_usd != null) return doc.budget.total_usd;
      } catch { /* ignore */ }
    }
  }
  return null;
}
import * as y from "yaml";
