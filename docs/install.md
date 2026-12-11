# Cài đặt theo harness

## Nguyên tắc

Một nguồn chỉ dẫn duy nhất: **`AGENTS.md` ở root**. Không có CLAUDE.md ở root —
kênh Claude dùng `.claude/agents/*.md`. Mỗi harness đúng một kênh (P5 — thành phần
chưa có adapter thì không phát hành trên kênh đó).

## Bước chung (mọi harness)

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut && cd tangerine-cut
git config core.hooksPath .githooks     # bật hook fail-closed
npm install -g .                        # cài CLI `tangerine`
tangerine init --harness antigravity    # chọn: antigravity | claude | codex | opencode | dsh | all
tangerine ledger validate --fixtures && tangerine health
```

Lệnh `tangerine init` khởi tạo thư mục dữ liệu cục bộ (`ledger/projects/`, `catalog/snapshots/`, `catalog/views/`, `db.sqlite`, `classification.yaml`) và tự động cài cấu hình cho harness đã chọn.

## antigravity / gemini

Chạy `tangerine init --harness antigravity` (mặc định `--scope global`):

- Cài plugin `tangerine-cut` tại `~/.gemini/config/plugins/tangerine-cut/` gồm `plugin.json`, `rules/AGENTS.md` (gộp luật bất biến + vai `wutang`), 11 agent (`wutang.md` + 10 vai chuyên môn `tc-*.md`) và 7 skill trong `skills/` (`/tangerine-cut`, `/viet-prompt` cùng các file `commands/tc-*.md` được đóng gói tự động thành `skills/tc-*/SKILL.md` để gọi trực tiếp qua slash command `/tc-start`, `/tc-episode`, `/tc-shot`, `/tc-review`, `/tc-attest`).
- Truyền `--scope local` nếu chỉ muốn cài cục bộ vào `.agents/` của thư mục dự án hiện tại.
- Với Gemini CLI ở thư mục gốc repo, `.gemini/settings.json` cũng đặt sẵn `"contextFileName": "AGENTS.md"`.

## opencode

Chạy `tangerine init --harness opencode` để tạo `.opencode/opencode.json` và `AGENTS.md` (ở thư mục dự án mới) hoặc đọc trực tiếp khi mở repo. Kèm theo đó `harness add opencode` cài:
- `.opencode/agent/` — `wutang` (primary, chọn trong Select agent/Tab) + 10 vai `tc-*` (subagent, gọi bằng @mention).
- `.opencode/skill/` — skill `tangerine-cut` và `viet-prompt` (chuẩn Agent Skills), nạp tự động.
- `.opencode/command/` — lệnh slash `/tc-start`, `/tc-episode`, `/tc-shot`, `/tc-review`, `/tc-attest`, cùng `/tangerine-cut` và `/viet-prompt` biên dịch từ skill.

## codex

Chạy `tangerine init --harness codex` để nạp `.codex-plugin/plugin.json`, `AGENTS.md` và `skills/`.

## dsh (DeepSeek Harness — kênh 3, design §11)

Hai đường nạp, bổ sung cho nhau (đều khớp grammar skill của DSH: `name` kebab-case + `description`):

- **`tangerine init --harness dsh`** (mặc định `--scope global`):
  - `--scope local` — cài `.dsh/skills/` trong thư mục dự án (DSH nạp tự động, rank 100 — cao nhất) + `AGENTS.md` + `agents/` (11 vai) để AGENTS.md định tuyến được.
  - `--scope global` — cài 7 skill/lệnh vào `$DSH_HOME/skills/` (rank 400; `DSH_HOME` không đặt thì là `~/.dsh`). Không đụng `~/.dsh/AGENTS.md` — chỉ dẫn toàn cục của người dùng.
- **Bundle Cordis `.dsh-plugin/`** — plugin thật của DSH: đăng ký provider `tangerine-cut` vào registry `ctx.skills` (cùng cơ chế `@deepseek-ai/dsh-skill-badge`), phục vụ đủ 18 skill (2 skill + 5 lệnh `/tc-*` + 11 vai) ở rank 600 (bundled), hoạt động ở mọi workspace không phụ thuộc cài cục bộ. Cài bằng `dsh plugin --profile <tên> add <repo>/.dsh-plugin` hoặc `link:` thủ công — xem [.dsh-plugin/README.md](../.dsh-plugin/README.md).

Skill trùng tên giữa các lớp: DSH tự phân xử theo rank — project (100) > user (400) > bundled (600), nên bản cài `tangerine harness add dsh` luôn thắng bản bundle.

## claude

- **Subagent:** `.claude/agents/` (`wutang.md` và `tc-*.md`) — Claude Code nạp đủ 11 agent; mỗi file trỏ về `agents/` (nguồn sự thật) để không trùng lặp luật. `harness add` cài kèm `playbooks/` + `knowledge/` vào workspace để mọi tham chiếu playbook/knowledge trong vai agent đều có file thật.
- **Plugin (M6):** `/plugin marketplace add Stellarhold170NT/tangerine-cut` →
  `/plugin install tangerine-cut`.
- Không có CLAUDE.md ở root **theo chủ ý** — Claude Code đọc AGENTS.md không tự động;
  nếu cần memory cục bộ, tạo `CLAUDE.md` một dòng `Xem AGENTS.md` và KHÔNG commit.

## Giới hạn kênh 2 (codex/opencode/gemini/dsh — §12)

Hook harness (chặn ghi `vanguard.lock`, chặn `observe` của agent) chỉ có trên Claude
Code. Với kênh khác: **CI là lớp chặn duy nhất** — commit sửa tài liệu mà không kèm
observe của người → CI fail. Đây là giới hạn đã ghi rõ, không phải tính năng.
