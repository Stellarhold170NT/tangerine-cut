---
playbook: 06
title: "Lỗi trôi mặt / nhất quán"
review_after: 90d
---

# PB-06 — Lỗi trôi mặt / nhất quán nhân vật

## Dấu hiệu phát hiện
Agent kiểm tra độc lập phát hiện face drift / trang phục lệch trong frame; Defect
mức MAJOR+ theo shot.

## Hành động
1. Ghi Defect (mức, vị trí shot+timecode).
2. Thang giảm: restyle (trôi nhẹ) → đổi ảnh mốc (PB-03) → đổi prompt (PB-04).
3. Nếu trôi do ảnh mốc nén/quá cũ → sinh lại anchor từ PromptVersion gốc + seed đã duyệt.

## Phương án dự phòng
Nhân vật phụ → đơn giản hoá (ít frame gần, giảm thời lượng trên màn hình).

## Khi nào leo thang lên người
Trôi trên nhân vật chính trong BLOCKER → chặn GĐ8 (QC ba cổng), người quyết tiếp tục hay đổi phương án.

## Ghi sổ cái
Defect + GenerationRun các take xử lý + Defect.resolved (người ghi xác nhận).

## Bài học cập nhật
Model nào trôi nhiều ở loại cảnh nào → prior yield + bẫy cảnh ch01.
