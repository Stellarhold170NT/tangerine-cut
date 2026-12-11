---
playbook: 02
title: "Viết lại cảnh"
watches:
  paths: ["book/manuscript/**"]
review_after: 90d
---

# PB-02 — Viết lại cảnh (reshoot từ gốc)

## Dấu hiệu phát hiện
Shot hỏng quá trần take (6 / 10 hero có DecisionLog) — truy vấn: GenerationRun
đếm take theo shot ≥ trần.

## Hành động
1. Dừng sinh tiếp — guard chặn take thứ 7.
2. Quay về GĐ2 viết lại cảnh (đơn giản hoá, đổi góc, đổi beat).
3. Cập nhật Scene + Shot mới tham chiếu kịch bản mới.

## Phương án dự phòng
Trôi nhẹ → restyle thay vì sinh lại. Nhất quán hỏng → đổi ảnh mốc (PB-03).

## Khi nào leo thang lên người
Sửa lại kịch bản đã `locked` → mở lock theo quy tắc ch08 + DecisionLog.

## Ghi sổ cái
GenerationRun take cuối `reject` + reason; Defect; AuditLog (mở lock nếu có).

## Bài học cập nhật
Loại cảnh nào hay đốt take → cập nhật prior yield (ch17).
