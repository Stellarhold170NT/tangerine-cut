# Sử dụng CLI `tangerine` và quy trình 9 giai đoạn

## 1. Bảng tham chiếu đầy đủ CLI `tangerine`

### Khởi tạo và kiểm tra tổng trạng thái

| Lệnh | Tham số & Cờ | Mô tả |
|---|---|---|
| `tangerine init` | `--harness <tên> [--scope global\|local]` | Khởi tạo thư mục dự án, `classification.yaml`, `db.sqlite` và cài harness |
| `tangerine harness add` | `<tên> [--scope global\|local]` | Cài mới hoặc cập nhật tích hợp AI harness trên workspace đã khởi tạo |
| `tangerine health` | — | Trả về bitmask sức khỏe: `0` là sạch, `4` là sổ cái lỗi, `16` là bảng giá quá hạn 7 ngày |
| `tangerine status` | `[episode_id]` | Liệt kê dự án, ngân sách trần, trạng thái từng tập, hạn chót và lỗi `Defect` đang mở |

### Sổ cái và truy vấn SQLite

| Lệnh | Tham số & Cờ | Mô tả |
|---|---|---|
| `tangerine ledger add` | `<bảng> <file.yaml\|json\|-> [--project <slug>]` | Kiểm định schema, ghi file gốc vào `ledger/projects/` và đồng bộ ngay vào `db.sqlite` |
| `tangerine ledger query` | `[bảng] [--where k=v] [--json]` | Liệt kê nhanh bản ghi từ bảng `record` trong `db.sqlite` |
| `tangerine ledger sql` | `"<SELECT ...>" [--json]` | Chạy truy vấn SQL chỉ đọc trên `db.sqlite` (từ chối mọi lệnh `INSERT`/`UPDATE`/`DELETE`) |
| `tangerine ledger validate` | `[--fixtures\|--staged\|--full]` | Kiểm định JSON Schema, tính toàn vẹn khóa ngoại và đường dẫn `media://` |
| `tangerine index rebuild` | — | Dựng lại toàn bộ 5 bảng trong `db.sqlite` (`record`, `models`, `price_snapshots`, `price_rules`, `generation_runs`) |
| `tangerine assets verify` | — | Đối chiếu toàn bộ đường dẫn `media://<alias>/...` trong sổ cái với file thực tế và mã `sha256` |

### Danh mục giá và kiểm soát ngân sách

| Lệnh | Tham số & Cờ | Mô tả |
|---|---|---|
| `tangerine price current` | `[--json]` | Dựng `catalog/views/prices.md` và `prices.json` từ snapshot mới nhất kèm cờ tuổi giá (`🟢` ≤ 7 ngày, `🟡` 8–14 ngày, `🔴` > 14 ngày) |
| `tangerine price compare` | `[nhóm]` | So sánh đơn giá quy đổi USD giữa các model cùng nhóm |
| `tangerine price history` | `<provider>` | Xem chuỗi lịch sử thay đổi giá theo ngày của một nhà cung cấp |
| `tangerine price add` | `<file.yaml>` | Nhập snapshot giá thủ công (bắt buộc có `excerpt` nguyên văn và `verified_by: human`), cập nhật view và `db.sqlite` |
| `tangerine cost guard` | `<model> <qty> [--mode <m>] [--resolution <r>]` | Cổng ngân sách bắt buộc trước khi tạo sinh; trả về một trong 4 trạng thái: `allow`, `needs_approval`, `deny` hoặc `stale_price` |
| `tangerine cost stats` | — | Thống kê số lượt chạy, tỷ lệ `keep`, chi phí USD và phần chi phí lãng phí theo từng model |

## 2. Quy trình sản xuất 9 giai đoạn và 3 cổng phát hành

Điều phối viên `wutang` không cho phép nhảy cóc giai đoạn. Giai đoạn kế tiếp chỉ mở khi đầu ra của cửa ải trước đạt trạng thái `approved` và có bản ghi `Approval` hợp lệ.

| Giai đoạn | Tên giai đoạn | Vai chủ trì | Cửa ải / Điều kiện chuyển tiếp |
|---|---|---|---|
| GĐ1 | Phân tích tập gốc | `tc-dao-dien`, `tc-risk-officer` | Chốt đặc tả 4 bảng và phân nhánh quyền A/B/C |
| GĐ2 | Kịch bản mới | `tc-dao-dien` | **Cổng 2:** Người thật ký `Approval` (`approver_kind: human`) |
| GĐ3 | Sinh ảnh & khóa nhất quán (3a/3b) | `tc-ky-su`, `tc-dao-dien` | Qua `tangerine cost guard` (`allow`), khóa ảnh mốc bằng `tc-dao-dien` |
| GĐ4 | Animatic & khóa nhịp | `tc-dao-dien` | **Cổng 2 lần hai:** Người thật ký khóa thời lượng từng shot |
| GĐ5 | Giọng & thoại | `tc-ky-su` | Ghi `AudioTake`; có `LicenseRecord` nếu mô phỏng giọng người thật |
| GĐ6 | Sinh shot | `tc-ky-su` | Qua `tangerine cost guard`, ghi đủ mọi `GenerationRun` (kể cả `reject`), trần 6 take mặc định |
| GĐ7 | Dựng & hậu kỳ | `tc-bien-tap` | Đạt chuẩn âm lượng `-16..-14 LUFS`, khớp phụ đề vùng an toàn, chốt `picture lock` |
| GĐ8 | QC ba cổng phát hành | `tc-kiem-tra`, `tc-dao-dien`, `tc-risk-officer` | **Cổng 1** (60 điểm, 0 `BLOCKER`) + **Cổng 2** (thẩm mỹ) + **Cổng 3** (`LicenseRecord` do người khác Cổng 2 ký) |
| GĐ9 | Phát hành | `tc-bien-tap`, `tc-dao-dien` | Người thật chạy `vanguard observe`, đóng gói `DistributionVersion` và lưu sổ cái |

## 3. Đội ngũ 11 AI agent

| Tên agent | Vai trò và phạm vi |
|---|---|
| `wutang` | Điều phối viên trung tâm: đọc `tangerine health` và `status`, định tuyến 9 giai đoạn, giữ cổng duyệt và ghi `AuditLog` |
| `tc-dao-dien` | Đạo diễn AI: chủ trì GĐ1, GĐ2, GĐ4; duyệt chéo ảnh mốc GĐ3b; chuẩn bị Cổng 2 và viết lại cảnh khi vượt trần take |
| `tc-ky-su` | Kỹ sư prompt và asset: chủ trì GĐ3, GĐ5, GĐ6; quản lý ảnh mốc, `PromptVersion`, `AudioTake`, `GenerationRun` và ghi `LicenseRecord` |
| `tc-bien-tap` | Biên tập viên: chủ trì GĐ7 (dựng, âm thanh, phụ đề) và chuẩn bị phát hành GĐ9 |
| `tc-kiem-tra` | Agent kiểm tra chất lượng (chỉ đọc): vận hành 4 tuyến kiểm tra độc lập ở ngữ cảnh sạch, sàng lọc Cổng 1 và lập `Defect` |
| `tc-producer` | Producer: theo dõi tiến độ từng tập, hạn chót, khối lượng và điều phối bàn giao nhân sự |
| `tc-cost-advisor` | Cố vấn chi phí: đọc giá từ lớp hiện hành, tính giá mỗi phút dùng được và chạy hậu kiểm quyết định chi tiêu |
| `tc-risk-officer` | Cán bộ rủi ro pháp lý: kiểm tra nhánh quyền A/B/C, `LicenseRecord`, nhãn AI và 7 dòng bằng chứng Cổng 3 |
| `tc-ban-ghi` | Thư ký sổ cái: bảo đảm ghi trước khi làm, tuân thủ `append-only` và xác minh schema 17 bảng |
| `tc-hoi-dong` | Hội đồng tài liệu: phản biện văn bản ra quyết định bằng 8 ghế độc lập và 1 judge ẩn danh |
| `tc-evolver` | Quản lý tiến hóa tri thức: theo dõi `knowledge/watchlist.yaml`, phân loại thay đổi và lập đề xuất cập nhật tài liệu |

## 4. Danh mục 17 bảng sổ cái

Các schema JSON nằm tại `ledger/schema/` và áp dụng quy tắc khóa bổ sung (`additionalProperties: false`):

1. **Sản xuất lõi (14 bảng):** `project`, `episode`, `scene`, `shot`, `character`, `prompt_version`, `generation_run`, `review`, `defect`, `license_record`, `approval`, `audio_take`, `model_snapshot`, `distribution_version`.
2. **Kiểm soát và bàn giao (3 bảng):** `decision_log` (quyết định ngân sách/chiến lược kèm điều kiện xem lại), `audit_log` (nhật ký sự kiện điều phối và bộ đếm `BLOCKED`), `artifact` (tài sản đầu ra GĐ1–GĐ7 theo ba trạng thái `draft`, `locked`, `approved`).

## 5. Bảng tra cứu 11 playbook sự cố (`playbooks/`)

| Mã | Tình huống kích hoạt | File quy trình |
|---|---|---|
| PB-01 | Khởi tạo phim mới và hồ sơ dự án đầu tiên | `playbooks/pb-01-bat-dau-phim-moi.md` |
| PB-02 | Viết lại cảnh khi vượt trần take (6 take thường, 10 take cảnh chủ lực) | `playbooks/pb-02-viet-lai-canh.md` |
| PB-03 | Đổi ảnh mốc nhân vật hoặc bối cảnh giữa chừng | `playbooks/pb-03-thay-anh-moc.md` |
| PB-04 | Sinh lại shot hỏng và chẩn đoán nguyên nhân (Bảng 13.1, thang lip-sync 8 cấp) | `playbooks/pb-04-sinh-lai-shot-hong.md` |
| PB-05 | Thay đổi model AI giữa dự án kèm cập nhật giá và quyền | `playbooks/pb-05-doi-model.md` |
| PB-06 | Xử lý lỗi trôi mặt và mất nhất quán thị giác (Bảng 11.1, checklist 10 câu) | `playbooks/pb-06-troi-mat.md` |
| PB-07 | Khôi phục khi hỏng `db.sqlite`, mất file sổ cái hoặc sai lệch `sha256` | `playbooks/pb-07-mat-du-lieu.md` |
| PB-08 | Ứng phó khẩn cấp khi lộ khóa API hoặc thông tin nhạy cảm | `playbooks/pb-08-ro-ri-bi-mat.md` |
| PB-09 | Bàn giao công việc khi thành viên rời dự án đột ngột | `playbooks/pb-09-nguoi-ro-khoi.md` |
| PB-10 | Kết thúc dự án, nghiệm thu sổ cái và lưu trữ phim | `playbooks/pb-10-ket-thuc-phim.md` |
| PB-11 | Thu hồi đồng thuận bản quyền hoặc gỡ bản phát hành khẩn cấp | `playbooks/pb-11-thu-hoi-dong-thuan.md` |
