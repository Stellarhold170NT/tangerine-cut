---
playbook: 10
title: "Kết thúc phim"
review_after: 90d
---

# PB-10 — Kết thúc phim

## Dấu hiệu phát hiện
GĐ9 (Phát hành) hoàn tất: DistributionVersion mọi kênh có nhãn AI + bằng chứng quyền đủ.

## Hành động
1. Đóng checkpoint cuối; xác nhận mọi Defect đã `resolved/wontfix` (có lý do).
2. `tc cost variance` — so hiến chương với thực tế từng GĐ.
3. `/tc-retro` — bài học thật từ sổ cái: prior yield lệch, playbook thiếu, kỹ thuật
   hiệu quả hơn dự kiến → thành đề xuất cho vòng tiến hoá.

## Phương án dự phòng
Variance lệch lớn → ghi DecisionLog phân tích trước khi mở phim kế tiếp.

## Khi nào leo thang lên người
Chốt phim là quyết định của người — agent báo trạng thái, không tự chốt.

## Ghi sổ cái
AuditLog (đóng phim); proposals từ retro (nếu có).

## Bài học cập nhật
Đây chính là nơi sinh dữ liệu tự cải tiến — không retro là mất bài học.
