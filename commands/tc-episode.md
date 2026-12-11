---
name: tc-episode
description: "Điều phối tập phim từ GĐ1 đến GĐ4 — phân tích tập gốc, viết kịch bản mới, sinh ảnh mốc và khóa nhịp animatic qua Cổng 2."
---

# /tc-episode — GĐ1 đến GĐ4 (Phân tích đến Animatic được ký)

Vai điều phối: `wutang`. Phạm vi: GĐ1 (Phân tích tập gốc) đến GĐ4 (Animatic & khóa nhịp).

## Các bước thực hiện

1. **GĐ1 — Phân tích tập gốc:** Giao `tc-dao-dien` (phối hợp `tc-risk-officer` chốt nhánh quyền A/B/C) phân tích cấu trúc 4 bảng theo `skills/viet-prompt/references/01-phan-tich-va-kich-ban.md`.
2. **GĐ2 — Kịch bản mới:** Giao **`tc-dao-dien`** viết kịch bản và shot list từ bản đặc tả chức năng (mỗi câu thoại tối đa 20 từ, không bẫy cảnh). **Cổng 2:** Đạo diễn (người thật) ký `approval` (`approver_kind: human`) trước khi qua bước tiếp theo.
3. **GĐ3 — Sinh ảnh & khóa nhất quán (3a/3b):** Chạy `tangerine cost guard <model> <qty>` (`allow` mới tiếp). Giao `tc-ky-su` dựng character sheet và location plate; `tc-dao-dien` duyệt chéo checklist 5 nhóm để ký `approved` (`canonical_sheet_ref` chỉ trỏ `artifact` đã `approved`).
4. **GĐ4 — Animatic & khóa nhịp:** Giao `tc-dao-dien` chốt thời lượng từng shot, hook 0–5 giây và cliffhanger cắt trước đáp án. **Cổng 2 lần hai:** Người thật ký `approval` trước khi mở GĐ5/GĐ6.
5. **Ghi sổ cái sau mỗi bước:** `tc-ban-ghi` ghi qua `tangerine ledger add` (`episode`, `scene`, `shot`, `artifact`, `prompt_version`) và chạy `tangerine ledger validate`.

## Điều kiện chặn

- Không mở giai đoạn sau khi cửa ải trước chưa có `approval` hợp lệ — không nhảy giai đoạn.
- GĐ3 phát sinh chi tiêu: bắt buộc `tangerine cost guard` trả `allow` trước khi đề xuất tạo sinh.
