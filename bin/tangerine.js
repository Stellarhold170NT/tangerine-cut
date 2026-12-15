#!/usr/bin/env node
// tangerine — CLI sổ cái tangerine-cut. Cài: npm install -g tangerine-cut
// Lệnh: ledger validate | health | price current|history|add | cost guard|variance
//       status | index rebuild | assets verify
import { runValidate } from "../src/tc-validate.js";
import { runLedgerAdd, runLedgerQuery, runLedgerSql } from "../src/tc-ledger.js";
import { runPrice } from "../src/tc-price.js";
import { runCost, runCostStats } from "../src/tc-cost.js";
import { runIndex } from "../src/tc-index.js";
import { runInit, runHarnessAdd } from "../src/tc-init.js";
import { runHealth } from "../src/tc-health.js";
import { runAssets } from "../src/tc-assets.js";
import { runStatus } from "../src/tc-status.js";
import { runContextPack } from "../src/tc-context.js";
import { runQcSample } from "../src/tc-qc.js";
import { runImpact } from "../src/tc-impact.js";
import { runEditInit, runEditOpen, runEditCommit } from "../src/tc-edit.js";
import { fail, resolveWorkRoot } from "../src/util.js";

const [, , cmd, sub, ...rest] = process.argv;
const allArgs = [sub, ...rest].filter(Boolean);
const args = rest.filter(function (a) { return a.startsWith("--"); });
const pos = rest.filter(function (a) { return !a.startsWith("--"); });
const has = function (name) { return args.includes("--" + name) || args.includes(name); };
function optVal(list, flag) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === flag && i + 1 < list.length) return list[i + 1];
    if (list[i].startsWith(flag + "=")) return list[i].slice(flag.length + 1);
  }
  return null;
}

const root = resolveWorkRoot();

try {
  switch (cmd) {
    case "init": {
      const harness = optVal(allArgs, "--harness");
      const scope = optVal(allArgs, "--scope") || "global";
      process.exitCode = runInit(root, { harness, scope });
      break;
    }
    case "harness": {
      if (sub !== "add") {
        fail("dùng: tangerine harness add <antigravity|claude|codex|opencode|dsh|all> [--scope global|local]");
      }
      const scope = optVal(allArgs, "--scope") || "global";
      process.exitCode = runHarnessAdd(root, { harness: pos[0], scope });
      break;
    }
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
    case "context":
      if (sub !== "pack") fail("dùng: tangerine context pack <shot_id> [--json] [--fixtures]");
      process.exitCode = runContextPack(root, pos[0], { json: has("json"), fixtures: has("fixtures") });
      break;
    case "qc":
      if (sub !== "sample") fail("dùng: tangerine qc sample <media> [--shot <id>] [--master <imgPath>] [--ratio 9:16] [--out <dir>] [--json] [--fixtures]");
      process.exitCode = runQcSample(root, pos[0], {
        shot: optVal(rest, "--shot"),
        master: optVal(rest, "--master"),
        ratio: optVal(rest, "--ratio") || "9:16",
        out: optVal(rest, "--out"),
        json: has("json"),
        fixtures: has("fixtures"),
      });
      break;
    case "impact":
      process.exitCode = runImpact(root, sub && !sub.startsWith("--") ? sub : pos[0], {
        json: has("json") || allArgs.includes("--json"),
        fixtures: has("fixtures") || allArgs.includes("--fixtures"),
      });
      break;
    case "edit":
      if (sub === "init") {
        process.exitCode = runEditInit(root, pos[0], { force: has("force"), fixtures: has("fixtures") });
      } else if (sub === "open") {
        process.exitCode = runEditOpen(root, pos[0]);
      } else if (sub === "commit") {
        process.exitCode = runEditCommit(root, pos[0], pos[1], {
          phase: optVal(rest, "--phase"),
          id: optVal(rest, "--id"),
        });
      } else {
        fail("dùng: tangerine edit init <episode_id> [--force] | open <episode_id> | commit <episode_id> <file.mp4> [--phase 4|7]");
      }
      break;
    default:
      console.log("tangerine — sổ cái tangerine-cut v0.1.0");
      console.log("  tangerine init [--harness antigravity|claude|codex|opencode|dsh|all] [--scope global|local]");
      console.log("  tangerine harness add <antigravity|claude|codex|opencode|dsh|all> [--scope global|local]  # thêm harness sau init");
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
      console.log("  tangerine context pack <shot_id> [--json] [--fixtures] # chiếu gói ngữ cảnh sạch cho tc-ky-su");
      console.log("  tangerine qc sample <media> [--shot <id>] [--master <imgPath>]  # cắt contact sheet + checklist QC sớm");
      console.log("  tangerine impact <id> [--json] [--fixtures]            # truy vết phụ thuộc & đánh dấu shot stale");
      console.log("  tangerine edit init|open|commit <episode_id>           # cầu nối opt-in Diffusion Studio (chỉ dùng khi cần)");
      process.exitCode = (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") ? 0 : 2;
  }
} catch (e) {
  fail(String(e && e.message ? e.message : e));
}
