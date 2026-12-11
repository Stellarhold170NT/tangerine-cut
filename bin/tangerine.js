#!/usr/bin/env node
// tangerine — CLI sổ cái tangerine-cut. Cài: npm install -g tangerine-cut
// Lệnh: ledger validate | health | price current|history|add | cost guard|variance
//       status | index rebuild | assets verify
import fs from "node:fs";
import path from "node:path";
import { runValidate } from "../src/tc-validate.js";
import { runLedgerAdd, runLedgerQuery, runLedgerSql } from "../src/tc-ledger.js";
import { runPrice } from "../src/tc-price.js";
import { runCost, runCostStats } from "../src/tc-cost.js";
import { runIndex, syncMirror } from "../src/tc-index.js";
import { runHealth } from "../src/tc-health.js";
import { runAssets } from "../src/tc-assets.js";
import { runStatus } from "../src/tc-status.js";
import { fail, PKG_ROOT, resolveWorkRoot } from "../src/util.js";

const [, , cmd, sub, ...rest] = process.argv;
const args = rest.filter(function (a) { return a.startsWith("--"); });
const pos = rest.filter(function (a) { return !a.startsWith("--"); });
const has = function (name) { return args.includes(name); };

const root = resolveWorkRoot();

function runInit(workRoot) {
  for (const rel of ["ledger/projects", "catalog/snapshots", "catalog/views"]) {
    fs.mkdirSync(path.join(workRoot, rel), { recursive: true });
  }
  const cls = path.join(workRoot, "classification.yaml");
  if (!fs.existsSync(cls)) {
    fs.writeFileSync(cls, "# classification.yaml — denylist cục bộ (gitignore, không commit)\nclient_patterns:\n  - \"<ten-don-vi-khach-1>\"\nclient_domains:\n  - \"<mien-khach.vn>\"\n");
  }
  const synced = syncMirror(workRoot, { quiet: true });
  const mode = path.resolve(workRoot) === PKG_ROOT ? "dev-in-repo" : "end-user";
  console.log("✓ khởi tạo workspace tangerine (" + mode + ") tại " + workRoot);
  console.log("  tài sản gói (schema/book/playbooks/legal): " + PKG_ROOT);
  console.log("  dữ liệu runtime: ledger/projects/, catalog/snapshots/, catalog/views/, db.sqlite (" + synced.models + " model)");
  return 0;
}

try {
  switch (cmd) {
    case "init":
      process.exitCode = runInit(root);
      break;
    case "ledger":
      if (sub === "validate") {
        process.exitCode = runValidate(root, { mode: has("fixtures") ? "fixtures" : has("staged") ? "staged" : "full" });
      } else if (sub === "add") {
        const projIdx = rest.indexOf("--project");
        const projSlug = projIdx !== -1 ? rest[projIdx + 1] : null;
        process.exitCode = runLedgerAdd(root, pos[0], pos[1], projSlug);
      } else if (sub === "query") {
        const whereIdx = rest.indexOf("--where");
        const whereExpr = whereIdx !== -1 ? rest[whereIdx + 1] : null;
        process.exitCode = runLedgerQuery(root, pos[0], whereExpr, has("json"));
      } else if (sub === "sql") {
        process.exitCode = runLedgerSql(root, pos[0], has("json"));
      } else {
        fail("dùng: tangerine ledger validate [--fixtures|--staged|--full] | add <bảng> <file> [--project <slug>] | query [bảng] [--where k=v] [--json] | sql \"<SELECT ...>\"");
      }
      break;
    case "health": {
      const r = runHealth(root);
      console.log("health bits:", r.bits, r.describe);
      process.exitCode = r.bits === 0 ? 0 : 1;
      break;
    }
    case "price":
      if (sub === "current" || sub === "history" || sub === "refresh" || sub === "compare") {
        process.exitCode = runPrice(root, sub, pos[0]);
      } else if (sub === "add") {
        process.exitCode = runPrice(root, "add", pos[0]);
      } else fail("dùng: tangerine price current [--json] | compare [nhóm] | history <provider> | add <file.yaml> | refresh");
      break;
    case "status":
      process.exitCode = runStatus(root, pos[0]);
      break;
    case "cost":
      if (sub === "guard") {
        const model = pos[0];
        const qty = Number(pos[1] || "0");
        const modeIdx = rest.indexOf("--mode");
        const resIdx = rest.indexOf("--resolution");
        const mode = modeIdx !== -1 ? rest[modeIdx + 1] : null;
        const resolution = resIdx !== -1 ? rest[resIdx + 1] : null;
        process.exitCode = runCost(root, { model, qty, mode, resolution });
      } else if (sub === "stats") {
        process.exitCode = runCostStats(root);
      } else if (sub === "variance") {
        fail("tangerine cost variance: M4 — so hiến chương với GenerationRun");
      } else fail("dùng: tangerine cost guard <model> <qty> [--mode <m>] [--resolution <r>] | stats | variance");
      break;
    case "index":
      if (sub !== "rebuild") fail("dùng: tangerine index rebuild");
      process.exitCode = runIndex(root);
      break;
    case "assets":
      if (sub !== "verify") fail("dùng: tangerine assets verify");
      process.exitCode = runAssets(root);
      break;
    default:
      console.log("tangerine — sổ cái tangerine-cut v0.1.0");
      console.log("  tangerine init                                         # khởi tạo workspace làm phim (end-user hoặc dev)");
      console.log("  tangerine ledger validate [--fixtures|--staged|--full]");
      console.log("  tangerine ledger add <bảng> <file> [--project <slug>]  # ghi có kiểm định + đồng bộ db.sqlite");
      console.log("  tangerine ledger query [bảng] [--where k=v] [--json]   # truy vấn từ db.sqlite");
      console.log("  tangerine ledger sql \"<SELECT ...>\" [--json]           # truy vấn SQL chỉ đọc trên db.sqlite");
      console.log("  tangerine health                                       # bitmask tổng trạng thái");
      console.log("  tangerine price current [--json]                       # dựng catalog/views/prices.md + đồng bộ db.sqlite");
      console.log("  tangerine price compare [nhóm]                         # so sánh giá quy đổi USD");
      console.log("  tangerine price history <provider>                     # lịch sử snapshot của một nhà");
      console.log("  tangerine price add <file.yaml>                        # nhập giá tay + dựng view + đồng bộ db.sqlite");
      console.log("  tangerine status [episode]                             # cửa ải hiện tại, hạn, defect mở");
      console.log("  tangerine cost guard <model> <qty>                     # cổng ngân sách trước khi đề nghị chi tiền");
      console.log("  tangerine cost stats                                   # thống kê yield và chi phí lãng phí theo model");
      console.log("  tangerine index rebuild                                # đồng bộ lại db.sqlite từ ledger/ và catalog/");
      console.log("  tangerine assets verify                                # đối chiếu media:// + sha256");
      process.exitCode = (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") ? 0 : 2;
  }
} catch (e) {
  fail(String(e && e.message ? e.message : e));
}
