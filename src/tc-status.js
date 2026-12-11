// tc status — cửa ải hiện tại theo Episode (§6.4.1)
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const OPEN_DEFECT = ["open"];

function readYaml(f) {
  try { return YAML.parse(fs.readFileSync(f, "utf8").replace(/^#[^\n]*\n/gm, "")) || {}; }
  catch { return {}; }
}

export function runStatus(root, arg) {
  const projRoot = path.join(root, "ledger", "projects");
  if (!fs.existsSync(projRoot)) {
    console.log("chưa có dự án trong ledger/projects — bắt đầu bằng lệnh /tc-start (commands/tc-start.md)");
    return 0;
  }
  let shown = 0;
  for (const p of fs.readdirSync(projRoot).sort()) {
    const dir = path.join(projRoot, p);
    const pf = path.join(dir, "project", "project.yaml");
    if (!fs.existsSync(pf)) continue;
    const proj = readYaml(pf);
    shown++;
    console.log("dự án " + (proj.project_id || p) + " — " + (proj.title || "(không tên)")
      + (proj.budget && proj.budget.total_usd != null ? " — trần " + proj.budget.total_usd + " USD" : ""));
    const epDir = path.join(dir, "episode");
    if (fs.existsSync(epDir)) {
      for (const f of fs.readdirSync(epDir).sort()) {
        if (!f.endsWith(".yaml")) continue;
        const ep = readYaml(path.join(epDir, f));
        if (arg && ep.episode_id !== arg) continue;
        console.log("  episode " + (ep.episode_id || f) + " [" + (ep.status || "?") + "]"
          + (ep.deadline ? " — hạn " + ep.deadline : ""));
      }
    }
    const defDir = path.join(dir, "defect");
    if (fs.existsSync(defDir)) {
      for (const f of fs.readdirSync(defDir).sort()) {
        if (!f.endsWith(".yaml")) continue;
        const d = readYaml(path.join(defDir, f));
        if (OPEN_DEFECT.includes(String(d.status || "").toLowerCase())) {
          console.log("  ✗ defect mở " + (d.defect_id || f) + " — " + (d.description || ""));
        }
      }
    }
  }
  if (!shown) console.log("ledger/projects trống — bắt đầu bằng /tc-start (commands/tc-start.md)");
  return 0;
}
