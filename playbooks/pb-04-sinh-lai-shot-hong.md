---
playbook: 04
title: "Sinh lại shot hỏng"
review_after: 90d
---

# PB-04 — Sinh lại shot hỏng (trong trần take)

## Dấu hiệu phát hiện
Defect BLOCKER/MAJOR trên shot đã có take duyệt; hoặc take `reject` kèm reason
(face drift, artefact, sai continuity).

## Hành động
1. Chọn biện pháp theo thang giảm trong `book/manuscript/ch13-chat-luong-va-reshoot.md`: restyle → đổi ảnh mốc → đổi prompt → đơn
   giản hoá.
2. Sinh lại với PromptVersion **mới** (append-only — không sửa prompt cũ).
3. Ghi mọi take mới vào GenerationRun — kể cả hỏng.

## Phương án dự phòng
Quá trần → PB-02 viết lại cảnh. Model bất ổn định → PB-05 đổi model.

## Khi nào leo thang lên người
Chi phí take mới vượt phân bổ GĐ hiện tại → cost guard `needs_approval`.

## Ghi sổ cái
PromptVersion mới + GenerationRun + Defect (đóng khi take duyệt).

## Bài học cập nhật
Reason lặp trên cùng loại cảnh → cập nhật prompt skill / bẫy cảnh ở GĐ1 (Phân tích tập gốc).
