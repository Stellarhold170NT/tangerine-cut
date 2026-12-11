---
id: playbook-05
schema: document
watches:
  paths:
    - "catalog/models.yaml"
    - "catalog/fixtures/**"
    - "book/manuscript/ch12-giong-khau-hinh.md"
    - "book/manuscript/ch13-sinh-shot.md"
  review_after: 90d
---

# PB-05 — Đổi model giữa dự án

## Dấu hiệu nhận biết

Model đang dùng bị ngừng cung cấp, tăng giá đột biến, suy giảm chất lượng đầu ra dẫn đến tỷ lệ `keep` tụt sâu, hoặc xuất hiện model mới có chi phí trên mỗi phút dùng được tốt hơn rõ rệt.

## Quy trình xử lý

1. **Cập nhật bảng giá và quyền thương mại:** Thu thập `ModelSnapshot` mới của model thay thế kèm ngày thu, URL nguồn chính thức, trích đoạn nguyên văn điều khoản giá và quyền thương mại đầu ra. Chạy `tangerine price current` để xác nhận snapshot hợp lệ và không quá hạn 7 ngày.
2. **Kiểm tra ngân sách:** Chạy `tangerine cost guard <model-moi> <qty>` để đánh giá tác động lên phần ngân sách còn lại của dự án. Nếu biến động giá vượt ±50%, phải có xác nhận của người duyệt trước khi đưa vào sử dụng.
3. **Chạy benchmark nhỏ trên 2–3 shot đại diện:** Chọn các shot bao phủ đủ vùng rủi ro (một shot cận mặt có thoại, một shot hành động hoặc chuyển động máy) để sinh thử 4–6 take bằng model mới và chấm theo hai bộ tiêu chí từ sách:
   - **Chất lượng hình ảnh và chuyển động (5 tiêu chí Chương 13 §13.3):** Khớp shot list, qua 5 loại nhất quán, không artifact/tay thừa, khớp ánh sáng/plate và đúng beat cảm xúc.
   - **Âm thanh và khẩu hình (Rubric 25 điểm Chương 12 §12.4):** Kiểm tra xem model mới có hỗ trợ chính thức ngôn ngữ thoại của dự án hay không (nếu không hỗ trợ tiếng Việt native thì vẫn phải đi qua đường TTS + lip-sync); 2 reviewer chấm độc lập 5 tiêu chí (âm cuối môi, thanh điệu, độ mở miệng, nhịp nói, cảm xúc) với ngưỡng đạt ≥ 18/25.
4. **Đối chiếu tính đồng nhất khi dựng:** Đặt thử clip sinh từ model mới cạnh các clip của model cũ trên timeline GĐ7 để kiểm tra độ lệch tông màu, độ sắc nét và kết cấu da. Tính lại chi phí trên mỗi phút dùng được (có tính cả take hỏng `reject` theo Chương 17).

## Phương án dự phòng

- Nếu model mới làm lệch tông màu hoặc phong cách quá xa so với phần đã dựng của tập đang làm, chỉ áp dụng model mới từ tập tiếp theo hoặc cân màu đồng bộ ở GĐ7 nếu mức lệch nằm trong ngưỡng chỉnh được.
- Nếu không tìm được model thay thế đạt ngưỡng chất lượng trong ngân sách, đề xuất thu hẹp quy mô cảnh hoặc tạm dừng GĐ6 để chủ dự án quyết định bổ sung ngân sách.

## Thẩm quyền và leo thang

- Quyết định đổi model chính thức giữa chừng phải được ghi vào `DecisionLog` và được Đạo diễn AI cùng chủ dự án phê duyệt.
- Không được tư vấn hoặc chuyển model dựa trên giá ước đoán khi chưa có `ModelSnapshot` hợp lệ trong `catalog/`.

## Bản ghi sổ cái bắt buộc

- `ModelSnapshot`: bản ghi giá, ngày thu, trích đoạn nguồn và điều khoản quyền thương mại của model mới.
- `GenerationRun` và `Review`: toàn bộ các lượt sinh benchmark (kể cả take `reject`) kèm điểm đánh giá.
- `DecisionLog`: quyết định chuyển model và phạm vi áp dụng (từ cảnh nào hoặc tập nào).
- `AuditLog`: ghi nhận sự kiện thay đổi cấu hình model của dự án.
