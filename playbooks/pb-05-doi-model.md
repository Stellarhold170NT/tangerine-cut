---
playbook: 05
title: "Đổi model giữa dự án"
watches:
  paths: ["catalog/**"]
review_after: 90d
---

# PB-05 — Đổi model giữa dự án

## Dấu hiệu phát hiện
ModelSnapshot mới cho giá tăng/giảm hạn mức (±50% vượt ngưỡng); nền tảng thông
báo ngừng dịch vụ; yield thực tế sụt so với prior.

## Hành động
1. Thu snapshot mới (`tc price refresh` / `tc price add`).
2. Tính lại giá mỗi phút dùng được theo yield thật (ch17) cho model cũ vs. ứng viên mới.
3. Trình phương án theo cấu trúc cố vấn: hiện trạng → phương án (chi phí + rủi ro)
   → khuyến nghị → việc cần người quyết.

## Phương án dự phòng
Model mới thiếu bằng chứng yield → chạy thử 1 loại cảnh đo proxy `keep` trước khi
chuyển cả dự án.

## Khi nào leo thang lên người
Đổi model là quyết định chiến lược chi phí → DecisionLog (người ký) trước khi chuyển.

## Ghi sổ cái
ModelSnapshot mới; DecisionLog (phương án bị loại + điều kiện "xem lại"); AuditLog.

## Bài học cập nhật
So trước/sau quyết định bằng snapshot as-of — ghi kết quả vào DecisionLog để hậu kiểm.
