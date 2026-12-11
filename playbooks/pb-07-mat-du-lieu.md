---
playbook: 07
title: "Mất / khôi phục dữ liệu"
review_after: 90d
---

# PB-07 — Mất / khôi phục dữ liệu

## Dấu hiệu phát hiện
`tc assets verify` báo sha256 lệch / file mất; sổ cái merge conflict; index.db hỏng.

## Hành động
1. Dừng ghi mới vào bảng bị ảnh hưởng.
2. Đối chiếu: sổ cái dạng file + git là nguồn sự thật; index.db chỉ là chỉ mục —
   `tc index rebuild` dựng lại từ file.
3. Media mất → khôi phục từ kho ngoài theo alias + sha256 trong bản ghi.

## Phương án dự phòng
File sổ cái xung đột merge → so băm từng bản ghi với HEAD/merge-base; sai → khôi
phục theo nguyên tắc append-only (bản ghi tốt nhất mới nhất, không sửa lùi).

## Khi nào leo thang lên người
Mất media mà kho ngoài không còn bản sao → người quyết làm lại hay bỏ shot.

## Ghi sổ cái
AuditLog (sự kiện mất/phát hiện/khôi phục); Defect nếu ảnh hưởng sản phẩm.

## Bài học cập nhật
Chính sách backup của kho media nằm trong hiến chương — lệch thực tế → đề xuất sửa hiến chương.
