---
name: tc-council
description: "Hội đồng LLM biên soạn tài liệu mở rộng cho book — 3 ghế viết độc lập, tổng hợp, hội đồng 8 ghế rà trước khi xuất bản vào book/extensions/."
---

# /tc-council — hội đồng LLM biên soạn tài liệu mở rộng

Vai điều phối: `tc-orchestrator`. Đầu vào: một đề tài (ví dụ "góc quay và nhịp cắt").
Đầu ra: `book/extensions/ext-NN-ten-ngan.md` đã qua hội đồng rà soát.

## Bước

1. **Ghép ghế theo lens.** Mặc định 3 ghế, mỗi ghế một phiên LLM độc lập, ngữ cảnh
   sạch — chỉ nhận chương gốc liên quan + lens của mình:
   - Đạo diễn hình ảnh: cỡ cảnh, góc máy, ánh sáng, bố cục.
   - Biên tập viên: nhịp cắt, J-cut/L-cut, đan xen, dựng.
   - Chỉ đạo máy quay: công thức prompt, I2V, sinh lẻ/sinh dài, chaining.
   Đề tài có pháp lý → thêm `tc-risk-officer`; có chi phí → thêm `tc-cost-advisor`.
2. **Ghế viết riêng phần mình.** Mọi khuyến nghị phải dẫn được về chương gốc
   `book/manuscript/`; phần vượt bản gốc gắn nhãn `[mở rộng]` — tối đa 6 chỗ mỗi ghế.
3. **Điều phối tổng hợp** thành `ext-NN-ten-ngan.md`: mở đầu ngắn, các phần ghế
   theo thứ tự, bảng "Căn cứ chương gốc", danh sách ghế. Ghế nào lệch chương gốc
   → trả lại ghế sửa, không tự sửa hộ.
4. **Hội đồng rà** — chạy đúng `agents/tc-hoi-dong.md` (8 ghế + judge, ngữ cảnh
   sạch từng ghế). Exit 3 = còn MAJOR mở → quay lại bước 3.
5. **Xuất bản**: ghi file vào `book/extensions/`, cập nhật `book/00-index.md`
   phần mở rộng, commit `docs(book): publish <đề tài> extension via council`.
   Chương gốc không bị sửa — sai sót trong chương gốc đi theo quy trình nạp chương
   mới của `book/manuscript/README.md`, không vá qua extension.

## Chặn

- Không xuất bản khi judge chưa CONFIRMED.
- Không gộp hai ghế vào một phiên — mất độc lập là mất hội đồng.
- Không để extension sửa đổi chương gốc.
