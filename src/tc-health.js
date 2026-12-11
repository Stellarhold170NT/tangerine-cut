// tc health — bitmask Phụ lục B design.md
import fs from "node:fs";
import path from "node:path";
import { runValidate, rebuildPrices } from "./tc-validate.js";

export function runHealth(root) {
  const bits = { fatal: 1, stale_knowledge: 2, ledger_invalid: 4, over_budget: 8, stale_price: 16 };
  let mask = 0;
  const parts = [];

  // (4) sổ cái
  if (runValidate(root, { mode: "full" }) !== 0) mask |= bits.ledger_invalid;
  else parts.push("sổ cái: OK");

  // (16) tuổi giá
  const prices = rebuildPrices(root);
  let maxAge = 0;
  for (const m of prices.models) {
    const age = Math.floor((Date.now() - new Date(m.captured_dir.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3") + "T00:00:00Z").getTime()) / 86400000);
    if (age > maxAge) maxAge = age;
  }
  if (prices.models.length > 0 && maxAge > 7) {
    mask |= bits.stale_price;
    parts.push("giá cũ nhất " + maxAge + " ngày — chạy `tangerine price refresh`");
  }

  // (2) vanguard stale — gọi được thì đọc, không thì bỏ qua (bit vẫn 0: vanguard chưa cài)
  // (8) ngân sách — M4

  const describe = parts.length ? parts.join(" · ") : "sạch";
  return { bits: mask, describe };
}
