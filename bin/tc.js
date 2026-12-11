#!/usr/bin/env node
// tc — CLI sổ cái tangerine-cut. Cài: npm install -g tangerine-cut
// Lệnh: ledger validate | health | price current|history|add | cost guard|variance
//       status | index rebuild | assets verify
import { runValidate } from "../src/tc-validate.js";
import { runPrice } from "../src/tc-price.js";
import { runCost } from "../src/tc-cost.js";
import { runIndex } from "../src/tc-index.js";
import { runHealth } from "../src/tc-health.js";
import { runAssets } from "../src/tc-assets.js";
import { runStatus } from "../src/tc-status.js";
import { fail } from "../src/util.js";

const [, , cmd, sub, ...rest] = process.argv;
const args = rest.filter(function (a) { return a.startsWith("--"); });
const pos = rest.filter(function (a) { return !a.startsWith("--"); });
const has = function (name) { return args.includes(name); };

const root = process.cwd();

try {
  switch (cmd) {
    case "ledger":
      if (sub !== "validate") fail("dùng: tc ledger validate [--fixtures|--staged|--full]");
      process.exitCode = runValidate(root, { mode: has("fixtures") ? "fixtures" : has("staged") ? "staged" : "full" });
      break;
    case "health": {
      const r = runHealth(root);
      console.log("health bits:", r.bits, r.describe);
      process.exitCode = r.bits === 0 ? 0 : 1;
      break;
    }
    case "price":
      if (sub === "current" || sub === "history" || sub === "refresh") {
        process.exitCode = runPrice(root, sub, pos[0]);
      } else if (sub === "add") {
        process.exitCode = runPrice(root, "add", pos[0]);
      } else fail("dùng: tc price current [--json] | history <provider> | add <file.yaml> | refresh");
      break;
    case "status":
      process.exitCode = runStatus(root, pos[0]);
      break;
    case "cost":
      if (sub === "guard") {
        const model = pos[0];
        const qty = Number(pos[1] || "0");
        process.exitCode = runCost(root, { model, qty });
      } else if (sub === "variance") {
        fail("tc cost variance: M4 — so hiến chương với GenerationRun");
      } else fail("dùng: tc cost guard <model> <qty> | variance");
      break;
    case "index":
      if (sub !== "rebuild") fail("dùng: tc index rebuild");
      process.exitCode = runIndex(root);
      break;
    case "assets":
      if (sub !== "verify") fail("dùng: tc assets verify");
      process.exitCode = runAssets(root);
      break;
    default:
      console.log("tc — sổ cái tangerine-cut v0.1.0");
      console.log("  tc ledger validate [--fixtures|--staged|--full]");
      console.log("  tc health                      # bitmask theo Phụ lục B design.md");
      console.log("  tc price current [--json]      # xem giá hiện hành (view dẫn xuất)");
      console.log("  tc price history <provider>    # lịch sử snapshot của một nhà");
      console.log("  tc price add <file.yaml>       # nhập giá tay — excerpt + verified_by: human bắt buộc");
      console.log("  tc status [episode]            # cửa ải hiện tại, hạn, defect mở (§6.4.1)");
      console.log("  tc cost guard <model> <qty>    # cổng ngân sách trước khi đề nghị chi tiền");
      console.log("  tc index rebuild               # dựng lại index.db từ file (deterministic)");
      console.log("  tc assets verify               # đối chiếu media:// + sha256");
      process.exitCode = cmd ? 2 : 0;
  }
} catch (e) {
  fail(String(e && e.message ? e.message : e));
}
