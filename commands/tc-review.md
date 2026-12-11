---
name: tc-review
description: "Kiểm duyệt chất lượng GĐ8 qua ba cổng phát hành (checklist 60 điểm, Cổng 2 thẩm mỹ, Cổng 3 pháp lý) và hội đồng tài liệu."
---

# /tc-review — kiểm trước khi phát

Vai điều phối: `wutang`. Phạm vi: GĐ8; dùng lại cho mọi văn bản người nộp (hội đồng §6.6).

## Bước

1. Gọi `tc-kiem-tra`: chỉ xem được frame trích; đánh giá mục agent trong checklist 60 điểm (ch15) — mục thị giác động là của người, ghi rõ phần còn lại.
2. Lỗi BLOCKER: dừng — không chấp nhận rủi ro bằng `decision_log` (Cổng 1, §6.3); MINOR/MAJOR được chấp nhận có ký.
3. Cổng pháp lý (Cổng 3): `tc-risk-officer` kiểm nhãn AI + quảng cáo theo `catalog/legal/` — không viết cứng số hiệu luật trong bản ghi.
4. Hội đồng tài liệu cho văn bản: `tc-hoi-dong` chạy 8 ghế lens + judge ẩn danh (§6.6) — không ra quyết định nội bộ công khai.
5. Đủ cổng: `tc-ban-ghi` ghi `review` + `approval`; chuyển `/tc-attest`.

## Chặn

- Không phát khi còn BLOCKER; không sửa điểm checklist để qua cổng.
