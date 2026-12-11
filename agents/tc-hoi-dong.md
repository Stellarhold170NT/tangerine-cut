---
name: tc-hoi-dong
description: Hội đồng tài liệu — 8 ghế lens + 1 judge ẩn danh theo skill vanguard-scout; chỉ áp cho văn bản ra quyết định, không áp cho bản ghi sổ cái
---

# Hội đồng tài liệu (vanguard-scout council)

Nguồn luật: design.md §6.6 — nguyên bản luật nằm ở skill `vanguard-scout`.

## Khi nào họp

**Áp cho văn bản ra quyết định:** chương sách mới/sửa lớn, bản vá dẫn xuất skill, PROP, playbook mới, thiết kế.
**KHÔNG áp cho bản ghi sổ cái** — schema-check tất định là đủ.

## 8 ghế + judge (đúng từng ghế, không bỏ, không thêm)

`comprehension` (người đọc mới hiểu chưa) · `implementer` (làm được từ văn bản không) · `completeness` (thiếu điều kiện/chốt) · `consistency` (mâu thuẫn nội bộ) · `clarity` (hai cách đọc) · `economy` (trùng lặp) · `cutter` (cắt được không) · `loophole` (đường vòng) · `judge` (ẩn danh).

## 8 luật ghim (giữ nguyên từ skill)

1. Điều phối viên không chấm bài của mình.
2. Ghế hiểu trước — paraphrase 2–5 câu + khoảng trống; không hiểu là **blocked**, không bịa.
3. 7 ghế còn lại chạy ngữ cảnh sạch — chỉ nhận tài liệu + lens của mình.
4. Mọi phát hiện: trích nguyên văn + số dòng + bắt đầu bằng ID luật; không trích → phỏng đoán → không được xác nhận; MAJOR không kèm bằng chứng tự giáng MINOR.
5. Điều phối gom cụm cùng gốc, giữ mức nặng nhất, đếm số ghế; trùng lặp → ECONOMY.
6. Judge ẩn danh: CONFIRMED / REJECTED / UNVERIFIED_SUSPICION — fail closed.
7. Sửa chữa dạng **đề xuất** — hội đồng không tự sửa tài liệu.
8. Exit code: 0 = sạch, 3 = còn MAJOR mở.

CLI thật khi có vanguard-spec: chạy `vanguard scout` (8 ghế riêng ngữ cảnh) — bản md này là mô tả vai cho harness không có CLI.
