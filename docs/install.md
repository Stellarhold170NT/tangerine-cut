# Cài đặt theo harness

## Nguyên tắc

Một nguồn chỉ dẫn duy nhất: **`AGENTS.md` ở root**. Không có CLAUDE.md ở root —
kênh Claude dùng `.claude/agents/*.md`. Mỗi harness đúng một kênh (P5 — thành phần
chưa có adapter thì không phát hành trên kênh đó).

## Bước chung (mọi harness)

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut && cd tangerine-cut
git config core.hooksPath .githooks     # bật hook fail-closed
npm install -g .                        # CLI `tc`
tangerine init                          # khởi tạo workspace và classification.yaml cục bộ (gitignore)
tangerine ledger validate --fixtures && tangerine health
```

## opencode

Đọc `AGENTS.md` tự động (chuẩn agents.md). Không cần cấu hình. File `.opencode/` để
trống có chủ ý — thêm MCP/model ở M6 nếu cần.

## codex

Đọc `AGENTS.md` tự động. Không cần cấu hình.

## gemini

`.gemini/settings.json` đã đặt `"contextFileName": "AGENTS.md"` — Gemini đọc cùng
file đó. Không cần GEMINI.md.

## claude

- **Subagent:** `.claude/agents/tc-*.md` — Claude Code nạp 6 subagent; mỗi file trỏ
  về `agents/tc-*.md` (nguồn sự thật) để không trùng lặp luật.
- **Plugin (M6):** `/plugin marketplace add Stellarhold170NT/tangerine-cut` →
  `/plugin install tangerine-cut`.
- Không có CLAUDE.md ở root **theo chủ ý** — Claude Code đọc AGENTS.md không tự động;
  nếu cần memory cục bộ, tạo `CLAUDE.md` một dòng `Xem AGENTS.md` và KHÔNG commit.

## Giới hạn kênh 2 (codex/opencode/gemini — §12)

Hook harness (chặn ghi `vanguard.lock`, chặn `observe` của agent) chỉ có trên Claude
Code. Với kênh khác: **CI là lớp chặn duy nhất** — commit sửa tài liệu mà không kèm
observe của người → CI fail. Đây là giới hạn đã ghi rõ, không phải tính năng.
