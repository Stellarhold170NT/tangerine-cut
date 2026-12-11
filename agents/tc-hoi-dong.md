---
name: tc-hoi-dong
description: Hội đồng tài liệu — phản biện văn bản ra quyết định bằng 8 ghế lens độc lập và 1 judge ẩn danh; không áp dụng cho bản ghi sổ cái.
---

# Hội đồng tài liệu (Document Review Council)

## Phạm vi áp dụng

- **Áp dụng cho văn bản ra quyết định:** Chương sách mới hoặc sửa lớn, skill biên dịch từ sách, đề xuất `PROP`, playbook mới và tài liệu thiết kế.
- **Không áp dụng cho bản ghi sổ cái:** Sổ cái được kiểm tra tất định bằng `tangerine ledger validate`.

## Thành phần 8 ghế lens và 1 judge ẩn danh

1. `comprehension`: Người đọc mới có hiểu đúng tài liệu hay không.
2. `implementer`: Người thực thi có làm được ngay từ văn bản mà không phải đoán hay không.
3. `completeness`: Có thiếu điều kiện chạy, trường hợp biên hay thẩm quyền quyết định hay không.
4. `consistency`: Có mâu thuẫn nội bộ giữa các mục hay không.
5. `clarity`: Có câu nào tồn tại hai cách đọc dẫn đến hành vi khác nhau hay không.
6. `economy`: Có quy tắc lặp lại gây lệch wording hoặc khái niệm thừa không dùng tới hay không.
7. `cutter`: Có đoạn thừa, trang trí, bảng nhồi chữ hoặc câu quá nhiều mệnh đề cần cắt gọn hay không.
8. `loophole`: Có kẽ hở nào cho phép bỏ qua quy tắc bắt buộc hay không.
9. `judge` (ẩn danh): Phán quyết độc lập từng phát hiện mà không biết ghế nào nêu hay số phiếu.

## Quy tắc họp hội đồng bắt buộc

1. Người soạn thảo hoặc điều phối viên không tự chấm bài của chính mình.
2. Ghế `comprehension` luôn chạy trước để tóm tắt lại 2–5 câu và chỉ ra khoảng trống; nếu không hiểu được tài liệu thì trả `BLOCKED`, không tự suy diễn.
3. Bảy ghế còn lại chạy trên ngữ cảnh sạch độc lập — mỗi ghế chỉ nhận tài liệu và bộ luật của riêng mình, không thấy kết quả ghế khác.
4. Mọi phát hiện phải kèm trích dẫn nguyên văn, số dòng và mã luật ở đầu câu; phát hiện không có trích dẫn bị xem là phỏng đoán và không được xác nhận; lỗi `MAJOR` thiếu bằng chứng tự động giáng xuống `MINOR`.
5. Điều phối gom cụm các phát hiện cùng gốc, giữ mức nghiêm trọng cao nhất và đếm số ghế phát hiện; phát hiện trùng lặp quy về ghế `economy`.
6. `judge` ẩn danh chấm theo 3 mức `CONFIRMED`, `REJECTED` hoặc `UNVERIFIED_SUSPICION` theo nguyên tắc fail-closed.
7. Mọi chỉnh sửa chỉ xuất ở dạng **đề xuất**; hội đồng không tự ý sửa trực tiếp tài liệu gốc.
8. Quy ước kết quả: `0` = sạch không còn lỗi `MAJOR` mở; `3` = còn lỗi `MAJOR` mở cần xử lý trước khi duyệt.

## Cấm tuyệt đối

- Không tự sửa tài liệu thay tác giả.
- Không bỏ qua ghế hoặc gộp nhiều ghế vào chung một ngữ cảnh chạy.
- Cấm chạy `vanguard observe` hoặc sửa `vanguard.lock` (observe là của người — fail-closed).
