---
description: "Skill tangerine-cut: \"Hướng dẫn toàn diện về tangerine-cut: giới thiệu kiến trúc, cài đặt, cấu hình 4 AI harness, sử dụng CLI tangerine, vận hành quy trình 9 giai đoạn sản xuất phim AI và quy chuẩn đóng góp mã nguồn.\""
subtask: false
---

# Cẩm nang hệ thống `tangerine-cut`

`tangerine-cut` là hệ thống quản lý và điều phối sản xuất phim ngắn bằng AI theo quy trình 9 giai đoạn. Dự án kết hợp cẩm nang 24 chương, sổ cái 17 bảng định dạng YAML/JSONL, danh mục giá và quy chuẩn pháp lý có nguồn kiểm chứng, 11 playbook xử lý sự cố, công cụ dòng lệnh `tangerine` và đội ngũ 11 AI agent do `wutang` điều phối.

## 1. Kiến trúc và nguyên tắc vận hành

Hệ thống được thiết kế theo mô hình kiểm soát chặt dữ liệu, chi phí và quyền sở hữu trước khi tạo sinh:

- **Văn bản thuần là nguồn sự thật:** Dữ liệu dự án nằm trong `ledger/projects/` (YAML và JSONL) và giá model nằm trong `catalog/snapshots/`. File `db.sqlite` ở thư mục làm việc là bản chiếu đồng bộ tự động qua CLI để hỗ trợ truy vấn nhanh, không phải nơi sửa dữ liệu trực tiếp.
- **Mọi thao tác ghi đều đi qua CLI `tangerine`:** Khi thêm bản ghi sổ cái hoặc thêm bảng giá mới, CLI kiểm tra chặt JSON Schema, xác thực tham chiếu chéo và đồng bộ ngay vào `db.sqlite`.
- **Chỉ phụ thêm (append-only):** Các bảng lịch sử và quyết định không được ghi đè. Khi cần đính chính, hệ thống tạo bản ghi mới gắn trường `supersedes` trỏ tới bản cũ.
- **Media không đưa vào Git:** Video, hình ảnh và âm thanh được lưu tại kho ngoài và tham chiếu trong sổ cái bằng đường dẫn `media://<alias>/...` kèm mã băm `sha256`.
- **Con người giữ quyền quyết định:** Agent chỉ đọc sổ cái, đề xuất phương án, ghi nhận dữ kiện và kiểm tra điều kiện. Người thật phê duyệt chi phí, ký Cổng 2 (thẩm mỹ), ký Cổng 3 (pháp lý) và chạy lệnh xác nhận `vanguard observe`.

## 2. Cài đặt nhanh

Yêu cầu môi trường gồm **Node.js phiên bản 20 trở lên** và **Git**.

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut
cd tangerine-cut
npm install -g .
```

Sau khi cài lệnh `tangerine` toàn cục, bạn có thể khởi tạo một thư mục làm phim mới ở bất kỳ đâu (mỗi workspace chỉ khởi tạo một lần):

```bash
mkdir my-film && cd my-film
tangerine init --harness antigravity
```

Hệ thống hỗ trợ các giá trị `--harness` là `antigravity`, `claude`, `codex`, `opencode` hoặc `all`. Riêng với Antigravity, cài đặt mặc định là plugin toàn cục (`~/.gemini/config/plugins/tangerine-cut/`); thêm cờ `--scope local` nếu muốn cài gọn vào thư mục `.agents/` của dự án hiện tại.

Khi muốn thêm hoặc cập nhật cấu hình AI harness cho một workspace đã khởi tạo sẵn, chạy lệnh:

```bash
tangerine harness add antigravity --scope local
```

## 3. Cấu hình cốt lõi

| Thành phần | Vị trí mặc định | Vai trò trong dự án |
|---|---|---|
| `AGENTS.md` | Thư mục gốc hoặc plugin | Luật bất biến và giao thức điều phối dùng chung cho các AI harness |
| `classification.yaml` | Thư mục gốc workspace | Danh sách từ khóa và tên miền nhạy cảm của khách hàng (được `.gitignore`, dùng cho Git hook) |
| `TANGERINE_HOME` | Biến môi trường | Chỉ định thư mục workspace mục tiêu khi bạn gọi CLI `tangerine` từ bên ngoài dự án |
| `TC_MEDIA_ROOT` | Biến môi trường | Đường dẫn thư mục kho media cục bộ ánh xạ `media://<alias>/...` (mặc định là `.media-root` trong workspace) |

## 4. Sử dụng hằng ngày

### Chuỗi lệnh slash điều phối vòng đời phim

Trong AI chat (Antigravity, Claude Code, Codex hoặc OpenCode), quy trình 9 giai đoạn được vận hành qua các lệnh slash và kỹ năng sau:

1. `/tc-start`: Khởi tạo hồ sơ `Project`, hiến chương phim, trần ngân sách USD và kiểm tra sổ cái trước GĐ1.
2. `/tc-episode`: Điều phối GĐ1 đến GĐ4, từ phân tích tập gốc, viết kịch bản mới, khóa ảnh mốc 3a/3b cho tới khóa nhịp animatic qua Cổng 2.
3. `/tc-shot`: Điều phối GĐ5 đến GĐ7, gồm tạo giọng thoại, kiểm tra cổng ngân sách `tangerine cost guard`, sinh shot video I2V và dựng hậu kỳ.
4. `/tc-review`: Điều phối GĐ8 qua ba cổng phát hành (checklist 60 điểm, Cổng 2 thẩm mỹ, Cổng 3 pháp lý) và hội đồng tài liệu.
5. `/tc-attest`: Thu gom toàn bộ bằng chứng sổ cái và in lệnh `vanguard observe` để con người trực tiếp thực thi trước khi phát hành ở GĐ9.
6. `/viet-prompt`: Kỹ năng chuẩn hóa prompt 6 mục, công thức video 7 thành phần và chuyển đổi cú pháp theo từng công cụ AI.

### Các nhóm lệnh CLI chính

| Nhóm lệnh | Lệnh tiêu biểu | Mục đích |
|---|---|---|
| Khởi tạo & Harness | `tangerine init`, `tangerine harness add` | Khởi tạo thư mục làm phim, tạo `db.sqlite` và cài tích hợp AI harness |
| Giám sát dự án | `tangerine health`, `tangerine status [episode]` | Kiểm tra sức khỏe sổ cái, tuổi bảng giá, tiến độ tập và lỗi `Defect` đang mở |
| Sổ cái & Truy vấn | `tangerine ledger add`, `query`, `sql`, `validate` | Ghi bản ghi hợp lệ schema, truy vấn `db.sqlite` chỉ đọc và kiểm định tham chiếu |
| Giá & Ngân sách | `tangerine price current`, `compare`, `history`, `add` | Dựng bảng giá hiện hành, so sánh đơn giá quy đổi và nhập snapshot có trích nguồn |
| Kiểm soát chi phí | `tangerine cost guard`, `tangerine cost stats` | Thẩm định ngân sách trước khi tạo sinh và thống kê tỷ lệ `keep` theo model |
| Đồng bộ & Tài sản | `tangerine index rebuild`, `tangerine assets verify` | Dựng lại `db.sqlite` từ file gốc và đối chiếu đường dẫn `media://` với `sha256` |

## 5. Đóng góp mã nguồn và tri thức

Mọi đóng góp vào repository `tangerine-cut` cần tuân thủ 4 nguyên tắc sau:

1. **Cập nhật thiết kế trước khi sửa hành vi:** Các thay đổi về kiến trúc, schema hoặc giao thức agent phải được cập nhật trước vào [tài liệu thiết kế](../../.vanguard/docs/design.md).
2. **Bật hook kiểm soát an toàn:** Chạy `git config core.hooksPath .githooks` một lần sau khi clone repo để kích hoạt kiểm tra `gitleaks`, `classification.yaml` và `tangerine ledger validate`.
3. **Tách riêng commit văn bản và commit mã nguồn:** Hệ thống CI từ chối commit vừa sửa file `.md` (hoặc `vanguard.lock`) vừa sửa file code/cấu hình. Thông điệp commit viết bằng tiếng Anh theo mẫu `<type>(<scope>)?: <subject>`, kiểm tra trước bằng `python scripts/commitlint.py <base> HEAD`.
4. **Kiểm chứng đầy đủ:** Chạy `npm test` và `npm run eval` trước khi gửi thay đổi. Chỉ con người mới chạy `vanguard observe` để cập nhật `vanguard.lock`.

## 6. Tài liệu tham chiếu chi tiết (`references/`)

Tùy theo nhu cầu tra cứu của người dùng, đọc thêm đúng tài liệu chuyên sâu dưới đây:

- **Cài đặt và cấu hình chi tiết:** Đọc [01-cai-dat-va-cau-hinh.md](references/01-cai-dat-va-cau-hinh.md) để nắm rõ hai luồng End-user và Dev-in-repo, cấu hình từng AI harness (Antigravity, Claude Code, Codex, OpenCode), biến môi trường và cách xử lý sự cố cài đặt.
- **Vận hành CLI, 9 giai đoạn và sổ cái:** Đọc [02-su-dung-cli-va-quy-trinh.md](references/02-su-dung-cli-va-quy-trinh.md) để tra cứu cú pháp mọi lệnh CLI, ý nghĩa kết quả trả về, bảng 11 vai agent, 17 bảng sổ cái và 11 playbook xử lý sự cố.
- **Đóng góp và phát hành:** Đọc [03-dong-gop-va-phat-hanh.md](references/03-dong-gop-va-phat-hanh.md) để xem cấu trúc mã nguồn, tiêu chuẩn kiểm thử, quy tắc commit của `commitlint.py`, cơ chế Vanguard và quy trình tạo bản phát hành.

## Yêu cầu cụ thể

$ARGUMENTS
