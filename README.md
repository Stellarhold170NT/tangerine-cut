# tangerine-cut

[![ci](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml)
[![commit-lint](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml)
[![release](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml)

Hệ thống quản lý sản xuất phim AI gồm cẩm nang quy trình 9 giai đoạn, sổ cái dự án, danh mục giá model và công cụ dòng lệnh `tangerine`.

[![Video giới thiệu tangerine-cut — quy trình 9 giai đoạn, sổ cái, danh mục giá, CLI tangerine](https://img.youtube.com/vi/sCWwONiIK4Q/sddefault.jpg)](https://www.youtube.com/watch?v=sCWwONiIK4Q)

## Cấu trúc dự án

- `book/` — Cẩm nang 24 chương về quy trình sản xuất phim AI.
- `ledger/` — Sổ cái dự án lưu bằng YAML và JSONL theo 17 schema.
- `catalog/` — Bảng giá model kèm nguồn trích dẫn gốc và lịch sử cập nhật.
- `agents/` — Định nghĩa vai trò cho các AI agent điều phối, sản xuất và kiểm tra.
- `skills/`, `playbooks/`, `commands/` — Kỹ năng chuyên môn, quy trình xử lý sự cố và bộ lệnh cho agent.

Mọi dữ liệu gốc đều lưu dưới dạng file văn bản thuần. Các file media được tham chiếu qua giao thức `media://` kèm mã băm SHA-256 thay vì đưa trực tiếp vào Git.

## Cài đặt

Yêu cầu Node.js phiên bản 20 trở lên.

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut
cd tangerine-cut
npm install -g .
tangerine init --harness antigravity   # hoặc: claude | codex | opencode | dsh | all
```

Xem [hướng dẫn cài đặt chi tiết](docs/install.md) để cấu hình hook và các công cụ AI đi kèm.

## Sử dụng CLI `tangerine`

| Lệnh | Mô tả |
|---|---|
| `tangerine init [--harness <tên>]` | Khởi tạo dữ liệu làm phim, `db.sqlite` và tự động cài tích hợp cho AI harness (chỉ chạy một lần — lần 2 bị từ chối) |
| `tangerine harness add <tên>` | Thêm/cập nhật tích hợp harness (antigravity, claude, codex, opencode, dsh) sau khi init |
| `tangerine health` | Kiểm tra trạng thái tổng thể của sổ cái và bảng giá |
| `tangerine status [episode]` | Xem giai đoạn hiện tại, hạn chót và các lỗi đang mở |
| `tangerine ledger add <bảng> <file>` | Ghi bản ghi có kiểm định schema và đồng bộ `db.sqlite` |
| `tangerine ledger query [bảng]` | Truy vấn sổ cái từ `db.sqlite` |
| `tangerine ledger sql "<SELECT ...>"` | Chạy truy vấn SQL chỉ đọc trên `db.sqlite` |
| `tangerine ledger validate` | Kiểm tra toàn bộ sổ cái theo schema và đối chiếu tham chiếu |
| `tangerine price current` | Dựng lại bảng giá `catalog/views/prices.md` và đồng bộ `db.sqlite` |
| `tangerine price compare [nhóm]` | So sánh giá quy đổi USD giữa các model |
| `tangerine price history <provider>` | Xem lịch sử thay đổi giá của một nhà cung cấp |
| `tangerine price add <file.yaml>` | Nhập bản ghi giá thủ công kèm trích đoạn nguồn xác nhận |
| `tangerine cost guard <model> <qty>` | Kiểm tra hạn mức ngân sách và độ mới của giá trước khi tạo sinh |
| `tangerine cost stats` | Thống kê tỷ lệ `keep`, chi phí và lãng phí theo từng model |
| `tangerine index rebuild` | Đồng bộ lại `db.sqlite` từ `ledger/` và `catalog/` |
| `tangerine assets verify` | Đối chiếu đường dẫn `media://` và mã SHA-256 với kho lưu trữ ngoài |

Chạy bộ kiểm thử mặc định của dự án:

```bash
npm test
```

## Dùng với AI Agent

Chạy `tangerine init --harness <tên>` để cài tự động cho công cụ bạn dùng (thêm `--scope local` nếu muốn cài cục bộ trong thư mục dự án thay vì plugin toàn cục). Sau khi init, thêm hoặc cập nhật harness bằng `tangerine harness add <tên>`:

- **Antigravity / Gemini:** Cài plugin `tangerine-cut` vào `~/.gemini/config/plugins/tangerine-cut/` (gồm `rules/AGENTS.md` tích hợp vai điều phối `wutang`, 11 agent trong `agents/` và 7 skill/lệnh slash `/tangerine-cut`, `/viet-prompt`, `/tc-start`, `/tc-episode`, `/tc-shot`, `/tc-review`, `/tc-attest`), hoặc `.agents/` khi truyền `--scope local`.
- **Claude Code:** Nạp bộ subagent `.claude/agents/` và manifest `.claude-plugin/`.
- **Codex:** Nạp `.codex-plugin/` và `AGENTS.md`.
- **OpenCode:** Nạp `.opencode/opencode.json` + `AGENTS.md`; `wutang` hiện trong Select agent, các vai `tc-*` là subagent (@mention), skill `tangerine-cut`, `viet-prompt` và các lệnh `/tc-*` nạp tự động.
- **DeepSeek Harness (DSH):** `tangerine init --harness dsh` cài skill/lệnh vào `.dsh/skills/` (local) hoặc `$DSH_HOME/skills/` (global) kèm `AGENTS.md`; bundle Cordis `.dsh-plugin/` đăng ký toàn bộ skill + lệnh + vai vào registry `ctx.skills` của DSH (xem [.dsh-plugin/README.md](.dsh-plugin/README.md)).
- **Tất cả:** Dùng `--harness all` để cấu hình đồng thời cả năm công cụ. Mọi kênh đều cài kèm `playbooks/` (11 runbook) và `knowledge/` (watchlist + bộ khung vòng tiến hoá) vào workspace — không cài thì các tham chiếu `playbooks/pb-*.md`, `knowledge/*` trong vai agent thành tham chiếu treo.

## Tài liệu tham khảo

- [Tài liệu thiết kế hệ thống](.vanguard/docs/design.md)
- [Hướng dẫn cài đặt theo công cụ AI](docs/install.md)
- [Quy trình phát hành phiên bản](docs/release.md)
