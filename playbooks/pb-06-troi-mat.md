---
playbook: 06
title: "Xử lý lỗi trôi mặt và mất nhất quán"
watches:
  paths: ["book/manuscript/ch11-khoa-nhat-quan.md"]
review_after: 90d
---

# PB-06 — Xử lý lỗi trôi mặt và mất nhất quán

## Dấu hiệu nhận biết

Khi rà bảng ảnh liên tiếp (*contact sheet*) của các shot ở GĐ6 hoặc ghép timeline ở GĐ7, nhân vật bị biến đổi đường nét khuôn mặt, sai màu mắt/tóc, đổi trang phục, mất phụ kiện đặc trưng hoặc bối cảnh lệch bố cục so với bộ ảnh chuẩn (`canonical_sheet_ref`) và `location_plate` đã duyệt.

## Bảng kiểm tra nhanh 5 loại nhất quán (Bảng 11.1)

| Loại nhất quán | Vùng thường trôi | Cách kiểm tra nhanh |
|---|---|---|
| Nhận dạng | Đường chân tóc, hàm, tai | So cận mặt với ảnh chuẩn cùng góc; soi ba vùng rủi ro trước |
| Trang phục | Đường may, lớp áo, phụ kiện | So với ảnh trang phục chuẩn; đếm phụ kiện đeo trên người |
| Dáng và tư thế | Tỷ lệ cơ thể, bàn tay | So tỷ lệ đầu–thân với sheet; soi từng bàn tay |
| Ánh sáng | Hướng bóng, màu da | Đặt các shot cùng phòng cạnh nhau; so hướng bóng |
| Không gian | Vật lớn đổi chỗ | So với location plate; kiểm tra quy tắc 180 độ |

## Checklist 10 câu so sánh khung hình theo cặp (Chương 11 §11.4)

Rà từng shot theo cặp — so với shot ngay trước nó (tính tiếp diễn) và so với bộ ảnh chuẩn (tính chuẩn gốc):

1. Đường chân tóc, hàm và tai có khớp ảnh chuẩn không?
2. Màu mắt và kích thước mắt có đổi giữa các shot không?
3. Màu, độ dài và kiểu tóc có giữ nguyên trong cùng trạng thái không?
4. Đường may, lớp áo và màu trang phục có trôi ở mức chi tiết không?
5. Phụ kiện đeo trên người còn đúng vị trí, đúng tay đeo không?
6. Tỷ lệ cơ thể và chiều cao tương đối giữa các nhân vật đứng cạnh có ổn định không?
7. Hướng sáng và nhiệt độ màu da có nhất quán trong cùng bối cảnh không?
8. Các vật lớn của bối cảnh có đổi chỗ so với *location plate* không?
9. Đạo cụ trong tay có khớp trạng thái kịch bản yêu cầu không?
10. Tông màu tổng thể có nhảy đột ngột giữa hai shot liền kề không?

## Quy trình xử lý

1. **Phân loại mức độ lỗi trước khi chi tiền:**
   - **MINOR:** Trôi nhẹ trang phục, bóng đổ hoặc tông màu ở ngoài cận mặt → chỉnh màu/vá hậu kỳ ở GĐ7 hoặc chấp nhận nếu không ảnh hưởng mạch truyện.
   - **MAJOR:** Trôi nhận dạng ở shot phụ không có thoại → đổi cú quay hoặc vá cục bộ.
   - **BLOCKER:** Trôi nhận dạng ở cận mặt có thoại (nơi khán giả nhìn lâu nhất) → bắt buộc xử lý triệt để, không được ký bỏ qua.
2. **Xác minh khóa sổ cái:** Kiểm tra `Character` có đang ở trạng thái `approved` và mọi `Shot` trong cảnh có trỏ đúng một `canonical_sheet_ref` cùng đoạn mô tả khóa 50–80 từ nguyên văn hay không.
3. **Chọn phương án xử lý theo chi phí tăng dần:**
   - **Vá cục bộ:** Dùng FaceFusion hoặc PuLID với ảnh anchor làm tham chiếu (chỉ dùng cho lỗi trôi nhẹ, không thay thế phương pháp chính).
   - **Nhuộm lại / thay nhân vật:** Dùng Wan2.2 Animate để vừa giữ diễn xuất vừa cân bằng lại ánh sáng và nhận dạng.
   - **Sinh lại shot bằng ảnh chuẩn:** Sạch nhất nhưng đắt nhất; nếu thiếu góc quay thì bổ sung góc đó vào *anchor set* ở GĐ3b trước khi sinh lại.
4. **Áp dụng 3 quy tắc cho cảnh nhiều nhân vật (nếu lỗi xảy ra ở khung đông người):**
   - Giảm số ảnh nạp mỗi nhân vật (1 ảnh mặt + 1 ảnh thân gọn hơn cả sheet đầy đủ để tránh trộn đặc điểm).
   - Gọi nhân vật trong prompt bằng tên kèm một dấu hiệu phân biệt mạnh (ví dụ sẹo dọc má trái, màu áo, số áo).
   - Tách cảnh đối thoại hai người thành *shot / reverse-shot* cận từng người nói để khóa mặt và khẩu hình tốt hơn.

## Phương án dự phòng

- Nếu ảnh mốc hiện tại không giữ được nhận dạng qua nhiều góc máy dù đã kiểm tra prompt và tham chiếu, kích hoạt quy trình thay ảnh mốc ([PB-03](pb-03-thay-anh-moc.md)).
- Nếu lỗi trôi chỉ thoáng qua dưới 0,5 giây ở điểm chuyển tiếp, Biên tập viên có thể cắt bỏ khung hình lỗi hoặc thay bằng *insert shot* nếu không phá nhịp thoại.

## Thẩm quyền và leo thang

- Lỗi trôi mặt mức `BLOCKER` ở Cổng 1 (GĐ8) bắt buộc phải sửa; tuyệt đối không được dùng `DecisionLog` để chấp nhận rủi ro cho lỗi `BLOCKER`.
- Mọi chỉnh sửa vào bộ ảnh chuẩn đã `approved` hoặc thay đổi cấu trúc shot đã khóa ở animatic phải có `Approval` của Đạo diễn AI.

## Bản ghi sổ cái bắt buộc

- `Defect`: ghi nhận mã shot, loại nhất quán bị vi phạm (theo Bảng 11.1), timecode và mức độ (`MINOR` / `MAJOR` / `BLOCKER`).
- `GenerationRun` hoặc `PromptVersion`: bản ghi các lượt sinh hoặc vá khắc phục.
- `AuditLog`: cập nhật kết quả kiểm tra lại trên contact sheet sau khi sửa.
