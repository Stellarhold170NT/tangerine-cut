---
playbook: 01
title: "Bắt đầu phim mới"
watches:
  paths: ["catalog/**"]
review_after: 90d
---

# PB-01 — Bắt đầu phim mới

## Dấu hiệu phát hiện
Người nói "tôi muốn làm phim X, ngân sách Y" — `ledger/projects/` chưa có project.

## Hành động
1. Tạo `Project` (hiến chương: mục tiêu, định nghĩa xong, phân bổ ngân sách theo GĐ,
   ngoài phạm vi, ràng buộc cứng, kho media alias).
2. Tạo `Episode` đầu có `deadline`.
3. `tc cost guard` kiểm ngân sách khả dụng trước GĐ1 (Phân tích tập gốc).
4. Checkpoint GĐ1 tạo sẵn, trạng thái `draft`.

## Phương án dự phòng
Ngân sách dưới cấu hình tối thiểu → trình phương án giảm phạm vi (số tập, thời lượng)
trước khi mở GĐ1 — không mở phim "trả dần".

## Khi nào leo thang lên người
Hiến chương và trần dự án phải người ký (DecisionLog) — agent không tự mở trần.

## Ghi sổ cái
Project + Episode + AuditLog (mở phim).

## Bài học cập nhật
Sau mỗi phim: phân bổ ngân sách lệch GĐ nào → đề xuất điều chỉnh mặc định.
