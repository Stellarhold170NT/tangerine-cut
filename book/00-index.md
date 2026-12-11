---
review_after: 60d
---

# book/00-index.md — bản đồ chuẩn hoá

`book/manuscript/` điền theo quy trình §8.2 của `.vanguard/docs/design.md`:
bản gốc ngoài git (`archive/`) → tách đơn vị có ID → phân loại `classification.yaml`
(chủ dự án duyệt) → rút bài học ẩn danh → viết lại → quét denylist cục bộ → agent kiểm
tra độc lập đọc chéo → chủ dự án duyệt + observe.

## Chương đã chuẩn hoá trong repo

| Chương | Nội dung | Neo |
|---|---|---|
| [ch02](manuscript/ch02-kich-ban.md) | Kịch bản: đánh số cảnh, bẫy cảnh, tốc độ nói | [S2] |
| [ch03](manuscript/ch03-tien-do-va-moc.md) | Tiến độ, mốc paywall, checkpoint, trễ hạn | [S3] |
| [ch07](manuscript/ch07-quyen-va-phap-ly.md) | Nhánh quyền A/B/C, LicenseRecord, thu hồi | [S7] |
| [ch08](manuscript/ch08-pipeline-so-cai.md) | Pipeline 9 GĐ + sổ cái 14 bảng + 3 trạng thái + trần take | [S8] |
| [ch13](manuscript/ch13-chat-luong-va-reshoot.md) | Thang giảm chất lượng, trần take reshoot | [S13] |
| [ch15](manuscript/ch15-qc-60-diem.md) | QC 60 điểm (17B/31M/12m), ba cổng ký riêng | [S15] |
| [ch17](manuscript/ch17-gia-moi-phut-dung-duoc.md) | Giá mỗi phút dùng được, yield, proxy trước chi | [S17] |
| [ch19](manuscript/ch19-orchestrator.md) | Orchestrator 4 cơ chế, vai, cấu trúc tư vấn | [S19] |

## Chương còn lại

Các chương còn lại của mục lục 24 chương chờ **bản gốc sách** (`archive/`, ngoài
git): bản gốc có sẵn tri thức lõi → chuẩn hoá theo §8.2 và bổ sung vào bảng trên;
bản gốc chưa có → chương chưa nằm trong repo cho tới khi có bản gốc. Dữ kiện dễ đổi (model, giá) thuộc `catalog/`,
không nằm trong sách.

## Neo nguồn [S#]

Neo `Sn` trỏ về vị trí trong bản gốc sách (S1–S24), giữ nguyên số khi chuẩn hoá.
Bản gốc nằm ngoài git; danh sách đối chiếu đầy đủ cập nhật dần theo từng chương
được duyệt — file này là nơi duy nhất ghi.
