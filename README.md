# tangerine-cut

[![ci](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml)
[![commit-lint](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml)
[![release](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml)

**Hệ điều hành sản xuất phim AI** gồm cẩm nang 24 chương (quy trình 9 giai đoạn), sổ cái 19 bảng có kiểm định nhất quán, danh mục giá có nguồn và CLI `tangerine`.

<img width="2171" height="482" alt="image" src="https://github.com/user-attachments/assets/feb814ab-be85-4c40-b9aa-f28f0c466e29" />



## Điểm cốt lõi

- **File là nguồn sự thật, `db.sqlite` là bản mirror:** Mọi bản ghi sổ cái (19 schema YAML/JSONL) ghi qua CLI, append-only; media lưu kho ngoài và chỉ tham chiếu qua `media://alias/…` + `sha256`.
- **Khóa nhất quán động giữa các cảnh:** Quản lý `AssetState`, `SceneHandoff`, chặn `ReferenceConflict` (ảnh góc rộng vào shot cận cảnh, mâu thuẫn hướng xe/đối tượng), chiếu gói ngữ cảnh sạch (`context pack`) và truy vết shot bị cũ (`impact`).
- **QC sớm không cần API ngoài:** `qc sample` dùng `ffprobe`/`ffmpeg` kiểm tra kỹ thuật và cắt contact sheet kèm checklist cho `tc-kiem-tra` soi ngay ở GĐ3/GĐ6.
- **Kiểm soát chi tiêu cứng (`NG1`):** Agent không tự gọi API sinh media; mọi đề nghị chi tiền phải đi qua `tangerine cost guard` với bảng giá có nguồn trích dẫn.

## Cài đặt nhanh

Yêu cầu **Node.js ≥ 20** (tùy chọn `ffmpeg`/`ffprobe` cho `tangerine qc sample`).

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut
cd tangerine-cut
npm install -g .
tangerine init --harness antigravity   # antigravity | claude | codex | opencode | dsh | all
```

Xem [docs/install.md](docs/install.md) để cấu hình Git hook fail-closed (`gitleaks` + denylist) và chi tiết từng công cụ AI.

## Lệnh CLI `tangerine`

### Khởi tạo & Trạng thái

| Lệnh | Mô tả |
|---|---|
| `tangerine init [--harness <tên>] [--scope global\|local]` | Khởi tạo workspace dữ liệu, `db.sqlite` và tích hợp AI harness (chạy 1 lần) |
| `tangerine harness add <tên> [--scope global\|local]` | Thêm hoặc cập nhật tích hợp harness sau khi init |
| `tangerine health` | Bitmask tổng trạng thái sổ cái và độ mới bảng giá |
| `tangerine status [episode]` | Xem giai đoạn hiện tại, hạn chót và `Defect` đang mở |

### Sổ cái & Nhất quán

| Lệnh | Mô tả |
|---|---|
| `tangerine ledger validate [--fixtures\|--staged\|--full]` | Kiểm định 19 schema, toàn vẹn tham chiếu, phả hệ `AssetState` và `ReferenceConflict` |
| `tangerine ledger add <bảng> <file> [--project <slug>]` | Ghi bản ghi có kiểm định chặt và đồng bộ tức thì `db.sqlite` |
| `tangerine ledger query [bảng] [--where k=v] [--json]` | Truy vấn bản ghi từ `db.sqlite` |
| `tangerine ledger sql "<SELECT ...>" [--json]` | Chạy câu lệnh SQL chỉ đọc trên `db.sqlite` |
| `tangerine index rebuild` | Dựng lại `db.sqlite` từ `ledger/` và `catalog/` |
| `tangerine assets verify` | Đối chiếu đường dẫn `media://` và mã băm SHA-256 với kho ngoài |

### Ngữ cảnh, QC sớm & Truy vết phụ thuộc

| Lệnh | Mô tả |
|---|---|
| `tangerine context pack <shot_id> [--json] [--fixtures]` | Chiếu gói ngữ cảnh sạch tối thiểu (`AssetState` active, `SceneHandoff`, `Master Shot`, `creative_hash`) cho `tc-ky-su` |
| `tangerine qc sample <media> [--shot <id>] [--master <img>] [--ratio 9:16]` | Kiểm tra kỹ thuật (`9:16`, phân giải, thời lượng `>= 2s`) + cắt contact sheet kèm `checklist.md` cho `tc-kiem-tra` |
| `tangerine impact <id> [--json] [--fixtures]` | Truy vết đồ thị phụ thuộc xuôi và đánh dấu các shot bị `STALE` theo `creative_hash` |

### Giá & Ngân sách

| Lệnh | Mô tả |
|---|---|
| `tangerine price current [--json]` | Dựng `catalog/views/prices.md` từ snapshot lịch sử và đồng bộ `db.sqlite` |
| `tangerine price compare [nhóm]` | So sánh giá quy đổi USD giữa các model |
| `tangerine price history <provider>` | Xem lịch sử thay đổi giá của một nhà cung cấp |
| `tangerine price add <file.yaml>` | Nhập snapshot giá thủ công kèm URL và trích đoạn gốc |
| `tangerine cost guard <model> <qty>` | Cổng ngân sách bắt buộc trước khi đề nghị chi tiêu |
| `tangerine cost stats` | Thống kê tỷ lệ `keep`, chi phí và lãng phí theo model |

Chạy bộ kiểm thử:

```bash
npm test
```

## Hỗ trợ 5 AI Harness

Dùng `tangerine init --harness <tên>` (hoặc `tangerine harness add <tên>` để bổ sung; truyền `--scope local` để cài trong thư mục dự án). Mọi kênh đều cài kèm `playbooks/` (11 runbook) và `knowledge/`.

| Harness | Vị trí cài | Thành phần tích hợp |
|---|---|---|
| `antigravity` | `~/.gemini/config/plugins/tangerine-cut/` (hoặc `.agents/`) | `rules/AGENTS.md` (mặc định `wutang`), 11 agent, 7 skill/slash command |
| `claude` | `.claude/` & `.claude-plugin/` | Bộ subagent `.claude/agents/` và plugin manifest |
| `codex` | `.codex-plugin/` & `AGENTS.md` | Plugin Codex và chỉ dẫn root |
| `opencode` | `.opencode/` & `AGENTS.md` | `wutang` (Select agent), các vai `tc-*` (`@mention`), skill & lệnh `/tc-*` |
| `dsh` | `$DSH_HOME/skills/` (hoặc `.dsh/skills/`) + `.dsh-plugin/` | Bundle Cordis đăng ký skill, lệnh và vai vào `ctx.skills` ([chi tiết](.dsh-plugin/README.md)) |

Dùng `--harness all` để cấu hình đồng thời cả 5 công cụ.

## Cấu trúc dự án

- `book/` — Cẩm nang 24 chương về quy trình sản xuất phim AI.
- `ledger/` — 19 JSON Schema (`ledger/schema/`) và dữ liệu dự án YAML/JSONL.
- `catalog/` — Bảng giá model kèm nguồn trích dẫn và lịch sử snapshot.
- `agents/` — 11 vai chuyên môn do `wutang` điều phối.
- `skills/`, `playbooks/`, `commands/` — Kỹ năng viết prompt, 11 runbook sự cố và bộ lệnh quy trình.

## Tài liệu tham khảo

- [Thiết kế hệ thống (hợp đồng thiết kế)](.vanguard/docs/design.md)
- [Hướng dẫn cài đặt theo công cụ AI](docs/install.md)
- [Quy trình phát hành phiên bản](docs/release.md)
