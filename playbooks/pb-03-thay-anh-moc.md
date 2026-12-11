---
playbook: 03
title: "Thay ảnh mốc giữa chừng"
review_after: 90d
---

# PB-03 — Thay ảnh mốc giữa chừng

## Dấu hiệu phát hiện
Defect nhất quán lặp lại dù restyle; hoặc ảnh mốc bị phát hiện sai quyền.

## Hành động
1. Sinh ảnh mốc mới qua đủ GĐ3a/3b (qua ngưỡng → locked → đạo diễn ký → approved).
2. Shot dùng ảnh mới từ take tiếp theo; take cũ giữ nguyên trong lịch sử.
3. Cập nhật `canonical_sheet_ref` của Character — chỉ chấp nhận `approved`.

## Phương án dự phòng
Không kịp duyệt ảnh mới → tạm dừng GĐ6 (Sinh shot) cho shot liên quan (đầu vào không đạt →
trả về giai đoạn trước, không "vá chéo").

## Khi nào leo thang lên người
Ảnh mốc là đầu vào thay đổi nhân vật chính → đạo diễn ký duyệt bắt buộc.

## Ghi sổ cái
Character mới / Character.updated; Approval (human); AuditLog.

## Bài học cập nhật
Nguyên nhân đổi mốc (quyền? chất lượng?) → kiểm tra sớm hơn ở GĐ3 (ảnh mốc).
