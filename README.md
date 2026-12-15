# tangerine-cut

[![ci](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml)
[![commit-lint](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml)
[![release](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml)
[![GitHub Release](https://img.shields.io/github/v/release/Stellarhold170NT/tangerine-cut?logo=github&label=release)](https://github.com/Stellarhold170NT/tangerine-cut/releases/latest)
[![node](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=nodedotjs&logoColor=white)](https://github.com/Stellarhold170NT/tangerine-cut/blob/main/.github/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Hệ thống quản lý sản xuất phim AI. Agent cố vấn và ghi sổ. Con người quyết định, chi tiền và ký duyệt.

<img width="2171" height="482" alt="image" src="https://github.com/user-attachments/assets/feb814ab-be85-4c40-b9aa-f28f0c466e29" />

## Thành phần hệ thống

| Phần | Thư mục | Vai trò |
|---|---|---|
| Cẩm nang | `book/` | 24 chương về quy trình sản xuất phim AI, chia thành 9 giai đoạn |
| Sổ cái | `ledger/` | Ghi lại mọi shot, prompt, lần sinh, duyệt, lỗi, quyền và chi phí (19 schema) |
| Bảng giá | `catalog/` | Giá model và nền tảng, mỗi giá kèm ngày và nguồn |
| Tri thức mới | `knowledge/` | Tin tức, model mới → đề xuất → người duyệt → cập nhật cẩm nang |
| Vai agent | `agents/`, `skills/`, `playbooks/`, `commands/` | 11 vai, kỹ năng, quy trình xử lý sự cố và lệnh `/tc-*` |

## Nguyên tắc thiết kế

**Dữ liệu lưu dạng file.** Mỗi bản ghi là một file YAML hoặc JSONL. `db.sqlite` chỉ để tra cứu nhanh và luôn dựng lại được từ file. Media không vào git: sổ cái chỉ giữ đường dẫn `media://alias/…` và mã băm `sha256`.

**Nhất quán giữa các cảnh.**
- `AssetState` ghi trạng thái của nhân vật, đạo cụ, xe hoặc bối cảnh theo diễn biến truyện, ví dụ quần áo, hướng xe, ánh sáng.
- `SceneHandoff` chốt trạng thái cuối của một cảnh để cảnh sau nối tiếp đúng.
- Hai trạng thái mâu thuẫn nhau trên cùng một shot sẽ bị chặn (`ReferenceConflict`).

**QC sớm và truy vết.** Một shot sinh ra từ prompt nào, model nào, seed nào và tốn bao nhiêu đều truy được. Khi tài sản gốc đổi, các shot phụ thuộc vào nó được đánh dấu `STALE`.

**Kiểm soát chi tiêu.** Agent không tự gọi API sinh ảnh hay video. Mọi khoản chi phải qua `tangerine cost guard`, kết quả là `allow`, `needs_approval` hoặc `deny`. Giá cũ hơn 7 ngày bị cảnh báo.

## Quy trình 9 giai đoạn

1. Phân tích tập gốc
2. Kịch bản mới
3. Sinh ảnh và khóa nhất quán
4. Animatic và khóa nhịp
5. Giọng và thoại
6. Sinh shot
7. Dựng và hậu kỳ
8. QC ba cổng
9. Phát hành

Không được nhảy giai đoạn. Giai đoạn sau chỉ mở khi giai đoạn trước có bản ghi duyệt hợp lệ. Ba vai chủ trì là **Đạo diễn AI**, **Kỹ sư prompt & asset** và **Biên tập viên**. Người ghi dữ liệu không được tự duyệt chính dữ liệu đó, và các cổng quan trọng bắt buộc do người thật ký.

## Cài đặt

Yêu cầu **Node.js ≥ 20**. `ffmpeg`/`ffprobe` là tùy chọn, dùng cho `qc sample`.

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut
cd tangerine-cut
npm install -g .
tangerine init --harness antigravity   # antigravity | claude | codex | opencode | dsh | all
```

Hỗ trợ 5 harness: **Antigravity (Gemini)**, **Claude Code**, **Codex**, **OpenCode** và **DeepSeek Harness (DSH)**. Chi tiết xem [docs/install.md](docs/install.md).

## CLI `tangerine`

### Khởi tạo và trạng thái

| Lệnh | Mô tả |
|---|---|
| `tangerine init [--harness <tên>] [--scope global\|local]` | Khởi tạo workspace, `db.sqlite` và harness (chỉ chạy một lần) |
| `tangerine harness add <tên> [--scope global\|local]` | Thêm hoặc cập nhật harness sau khi đã `init` |
| `tangerine health` | Xem trạng thái sổ cái và bảng giá (bitmask) |
| `tangerine status [episode]` | Xem giai đoạn hiện tại, hạn chót và `Defect` đang mở |

### Sổ cái và nhất quán

| Lệnh | Mô tả |
|---|---|
| `tangerine ledger validate [--fixtures\|--staged\|--full]` | Kiểm định schema, tham chiếu và `ReferenceConflict` |
| `tangerine ledger add <bảng> <file> [--project <slug>]` | Ghi bản ghi đã kiểm định và đồng bộ `db.sqlite` |
| `tangerine ledger query [bảng] [--where k=v] [--json]` | Truy vấn sổ cái |
| `tangerine ledger sql "<SELECT ...>" [--json]` | Chạy SQL chỉ đọc |
| `tangerine index rebuild` | Dựng lại `db.sqlite` từ `ledger/` và `catalog/` |
| `tangerine assets verify` | Đối chiếu `media://` và `sha256` với kho media ngoài |

### Ngữ cảnh, QC và truy vết

| Lệnh | Mô tả |
|---|---|
| `tangerine context pack <shot_id> [--json]` | Gom ngữ cảnh sạch cho một shot: `AssetState`, `SceneHandoff`, `creative_hash` |
| `tangerine qc sample <media> [--shot <id>] [--master <img>]` | Kiểm tra kỹ thuật (`9:16`, `>= 2s`), cắt contact sheet và tạo `checklist.md` |
| `tangerine impact <id> [--json]` | Truy vết phụ thuộc và đánh dấu shot `STALE` |
| `tangerine edit init\|open\|commit <ep>` | Cầu nối opt-in Diffusion Studio (`edits/<ep>/` + `.media-root/`) |

### Giá và ngân sách

| Lệnh | Mô tả |
|---|---|
| `tangerine price current [--json]` | Dựng bảng giá hiện hành `catalog/views/prices.md` |
| `tangerine price compare [nhóm]` | So sánh giá quy đổi USD theo nhóm model |
| `tangerine price history <provider>` | Xem lịch sử giá của một nhà cung cấp |
| `tangerine price add <file.yaml>` | Nhập snapshot giá kèm URL và trích đoạn nguồn |
| `tangerine cost guard <model> <qty>` | Kiểm tra ngân sách trước khi đề nghị chi tiêu |
| `tangerine cost stats` | Thống kê tỷ lệ `keep` và chi phí lãng phí theo model |

Chạy kiểm thử: `npm test`

## Tài liệu

- [Thiết kế hệ thống](.vanguard/docs/design.md)
- [Hướng dẫn cài đặt](docs/install.md)
- [Quy trình phát hành](docs/release.md)
