# book/extensions — tài liệu mở rộng qua LLM council

Tài liệu chuyên sâu sinh ra từ hội đồng LLM (council), bổ sung cho chương gốc mà
KHÔNG sửa chương gốc. Một chủ đề một file `ext-NN-ten-ngan.md`.

## Quy tắc xuất bản

1. Mỗi phần của tài liệu do một ghế viết độc lập (một phiên LLM, ngữ cảnh sạch,
   chỉ nhận chương gốc + lens của ghế) — ghế không đọc phần ghế khác trước khi nộp.
2. Mọi khuyến nghị phải dẫn được về chương gốc `book/manuscript/chNN-*.md`; phần
   vượt ngoài bản gốc phải gắn nhãn `[mở rộng]` ngay sau câu, tối đa 6 chỗ mỗi phần.
3. Bản tổng hợp đi qua hội đồng tài liệu 8 ghế (`agents/tc-hoi-dong.md`) trước khi
   vào git — còn MAJOR mở là chưa xuất bản được.
4. Đầu mỗi file có bảng "Căn cứ chương gốc" + danh sách ghế đã tham gia.
5. Xung đột với chương gốc → chương gốc thắng; phần mở rộng bị loại hoặc ghi chú lại.

## Cách đề xuất chủ đề

Mở issue hoặc gọi `/tc-council <đề tài>` — điều phối viên tc-orchestrator ghép
ghế theo lens phù hợp (mặc định 3 ghế: đạo diễn hình ảnh, biên tập viên, chỉ đạo
máy quay), chạy đúng quy trình trong `commands/tc-council.md`.
