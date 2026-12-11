# tangerine-cut

[![ci](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml)
[![commit-lint](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml)
[![release](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml)
[![npm](https://img.shields.io/npm/v/tangerine-cut)](https://www.npmjs.com/package/tangerine-cut)
[![node](https://img.shields.io/node/v/tangerine-cut)](package.json)

Hệ thống quản lý sản xuất phim AI gồm cẩm nang quy trình 9 giai đoạn, sổ cái dự án, danh mục giá model và công cụ dòng lệnh `tangerine`.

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
```

Hoặc cài trực tiếp từ npm:

```bash
npm install -g tangerine-cut
```

Xem [hướng dẫn cài đặt chi tiết](docs/install.md) để cấu hình hook và các công cụ AI đi kèm.

## Sử dụng CLI `tangerine`

| Lệnh | Mô tả |
|---|---|
| `tangerine health` | Kiểm tra trạng thái tổng thể của sổ cái và bảng giá |
| `tangerine status [episode]` | Xem giai đoạn hiện tại, hạn chót và các lỗi đang mở |
| `tangerine ledger validate` | Kiểm tra toàn bộ sổ cái theo schema và đối chiếu tham chiếu |
| `tangerine price current` | Xem bảng giá model hiện hành |
| `tangerine price history <provider>` | Xem lịch sử thay đổi giá của một nhà cung cấp |
| `tangerine price add <file.yaml>` | Nhập bản ghi giá thủ công kèm trích đoạn nguồn xác nhận |
| `tangerine cost guard <model> <qty>` | Kiểm tra hạn mức ngân sách và độ mới của giá trước khi tạo sinh |
| `tangerine index rebuild` | Dựng lại chỉ mục `index.db` từ các file gốc |
| `tangerine assets verify` | Đối chiếu đường dẫn `media://` và mã SHA-256 với kho lưu trữ ngoài |

Chạy bộ kiểm thử mặc định của dự án:

```bash
npm test
```

## Dùng với AI Agent

Dự án dùng chung một file chỉ dẫn ở thư mục gốc là [`AGENTS.md`](AGENTS.md):

- **Codex và OpenCode:** Tự động đọc `AGENTS.md` khi mở dự án.
- **Gemini:** Cấu hình sẵn qua `.gemini/settings.json` để đọc `AGENTS.md`.
- **Claude Code:** Dùng bộ subagent khai báo trong `.claude/agents/`.

## Tài liệu tham khảo

- [Tài liệu thiết kế hệ thống](.vanguard/docs/design.md)
- [Hướng dẫn cài đặt theo công cụ AI](docs/install.md)
- [Quy trình phát hành phiên bản](docs/release.md)
