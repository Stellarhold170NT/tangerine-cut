// tc price — lớp lịch sử / hiện tại / truy vấn (§7.2)
import fs from "node:fs";
import path from "node:path";
import { rebuildPrices } from "./tc-validate.js";

const AGE = { green: 7, yellow: 14 };

function ageDays(dir) {
  // dir dạng YYYYMMDD → chuẩn hoá thành YYYY-MM-DD trước khi parse
  const iso = dir.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
  const d = new Date(iso + "T00:00:00Z");
  return Math.floor((Date.now() - d.getTime()) / 86400000);
}

export function runPrice(root, sub, arg) {
  const rebuilt = rebuildPrices(root);
  if (sub === "current") {
    const viewDir = path.join(root, "catalog", "views");
    fs.mkdirSync(viewDir, { recursive: true });
    fs.writeFileSync(path.join(viewDir, "prices.json"), JSON.stringify(rebuilt, null, 2) + "\n");
    const lines = ["# Giá hiện hành — view dẫn xuất từ catalog/snapshots (KHÔNG sửa tay)",
      "", "| Cờ | Model | Giá | Đơn vị | Ngày thu | Tuổi | Nguồn |",
      "|---|---|---|---|---|---|---|"];
    for (const m of rebuilt.models) {
      const age = ageDays(m.captured_dir);
      const flag = age <= AGE.green ? "🟢" : age <= AGE.yellow ? "🟡" : "🔴";
      lines.push("| " + flag + " | " + m.model + " | " + m.price + " | " + (m.unit || "?")
        + " | " + m.captured_dir + " | " + age + " ngày | " + (m.source_path || "") + " |");
    }
    lines.push("", "🔴 = quá 14 ngày — chạy `tc price refresh` trước khi tư vấn (§7.4 stale_price)");
    fs.writeFileSync(path.join(viewDir, "prices.md"), lines.join("\n") + "\n");
    if (process.argv.includes("--json")) console.log(JSON.stringify(rebuilt, null, 2));
    else console.log("✓ views/prices.json + views/prices.md dựng lại từ " + rebuilt.models.length + " model");
    return 0;
  }
  if (sub === "history") {
    if (!arg) { console.error("dùng: tc price history <provider-file-base>"); return 2; }
    const snapRoot = path.join(root, "catalog", "snapshots");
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
  console.error("refresh chưa có collector — nhập tay theo docs/gia-trich-nguyen-van.md");
  return 2;
}
import * as YAML from "yaml";
