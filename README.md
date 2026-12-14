# tangerine-cut

[![ci](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml)
[![commit-lint](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml)
[![release](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml)

Hệ thống quản lý sản xuất phim AI: cẩm nang 9 giai đoạn, sổ cái 19 bảng, bảng giá có nguồn và CLI `tangerine`.

https://github.com/user-attachments/assets/52e67209-f115-407c-8cde-5ae1ce1488a5

- **File là nguồn sự thật:** 19 schema YAML/JSONL đồng bộ sang `db.sqlite`; media lưu ngoài qua `media://alias/…` + `sha256`.
- **Khóa nhất quán & QC sớm:** `AssetState`, `SceneHandoff`, chặn `ReferenceConflict`, chiếu ngữ cảnh sạch (`context pack`), cắt contact sheet (`qc sample`) và truy vết shot cũ (`impact`).
- **Kiểm soát chi tiêu cứng (`NG1`):** Agent không tự gọi API sinh media; mọi khoản chi phải qua `tangerine cost guard`.

## Cài đặt

Yêu cầu **Node.js ≥ 20** (tùy chọn `ffmpeg`/`ffprobe` cho `qc sample`).

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut
cd tangerine-cut
npm install -g .
tangerine init --harness antigravity   # antigravity | claude | codex | opencode | dsh | all
```

Chi tiết cấu hình hook và harness xem [docs/install.md](docs/install.md).

## CLI `tangerine`

### Khởi tạo & Trạng thái

| Lệnh | Mô tả |
|---|---|
| `tangerine init [--harness <tên>] [--scope global\|local]` | Khởi tạo workspace, `db.sqlite` và harness (chạy 1 lần) |
| `tangerine harness add <tên> [--scope global\|local]` | Thêm hoặc cập nhật harness sau init |
| `tangerine health` | Bitmask trạng thái sổ cái và bảng giá |
| `tangerine status [episode]` | Giai đoạn hiện tại, hạn chót, `Defect` đang mở |

### Sổ cái & Nhất quán

| Lệnh | Mô tả |
|---|---|
| `tangerine ledger validate [--fixtures\|--staged\|--full]` | Kiểm định 19 schema, tham chiếu và `ReferenceConflict` |
| `tangerine ledger add <bảng> <file> [--project <slug>]` | Ghi bản ghi có kiểm định và đồng bộ `db.sqlite` |
| `tangerine ledger query [bảng] [--where k=v] [--json]` | Truy vấn sổ cái từ `db.sqlite` |
| `tangerine ledger sql "<SELECT ...>" [--json]` | Truy vấn SQL chỉ đọc trên `db.sqlite` |
| `tangerine index rebuild` | Dựng lại `db.sqlite` từ `ledger/` và `catalog/` |
| `tangerine assets verify` | Đối chiếu `media://` và `sha256` với kho ngoài |

### Ngữ cảnh, QC sớm & Truy vết

| Lệnh | Mô tả |
|---|---|
| `tangerine context pack <shot_id> [--json]` | Chiếu gói ngữ cảnh sạch (`AssetState`, `SceneHandoff`, `creative_hash`) |
| `tangerine qc sample <media> [--shot <id>] [--master <img>]` | Check kỹ thuật (`9:16`, `>= 2s`) + cắt contact sheet & `checklist.md` |
| `tangerine impact <id> [--json]` | Truy vết phụ thuộc và đánh dấu shot `STALE` |

### Giá & Ngân sách

| Lệnh | Mô tả |
|---|---|
| `tangerine price current [--json]` | Dựng `catalog/views/prices.md` và đồng bộ `db.sqlite` |
| `tangerine price compare [nhóm]` | So sánh giá quy đổi USD theo nhóm model |
| `tangerine price history <provider>` | Lịch sử giá của một nhà cung cấp |
| `tangerine price add <file.yaml>` | Nhập snapshot giá kèm URL và trích đoạn gốc |
| `tangerine cost guard <model> <qty>` | Cổng ngân sách trước khi đề nghị chi tiêu |
| `tangerine cost stats` | Thống kê tỷ lệ `keep` và chi phí lãng phí theo model |

Kiểm thử: `npm test`

## 5 AI Harness

| Harness | Vị trí cài | Tích hợp |
|---|---|---|
| `antigravity` | `~/.gemini/config/plugins/tangerine-cut/` (hoặc `.agents/`) | `rules/AGENTS.md` (`wutang`), 11 agent, 7 skill |
| `claude` | `.claude/` & `.claude-plugin/` | Subagent `.claude/agents/` + manifest |
| `codex` | `.codex-plugin/` & `AGENTS.md` | Plugin Codex + chỉ dẫn root |
| `opencode` | `.opencode/` & `AGENTS.md` | `wutang`, subagent `tc-*`, skill & lệnh `/tc-*` |
| `dsh` | `$DSH_HOME/skills/` (hoặc `.dsh/skills/`) + `.dsh-plugin/` | Bundle Cordis ([chi tiết](.dsh-plugin/README.md)) |

## Cấu trúc & Tài liệu

- `book/` (24 chương) · `ledger/` (19 schema) · `catalog/` (bảng giá) · `agents/` (11 vai) · `skills/`, `playbooks/`, `commands/`.
- [Thiết kế hệ thống](.vanguard/docs/design.md) · [Hướng dẫn cài đặt](docs/install.md) · [Quy trình phát hành](docs/release.md)
