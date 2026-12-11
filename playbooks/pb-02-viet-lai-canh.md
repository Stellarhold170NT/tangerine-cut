---
playbook: 02
title: "Viết lại cảnh khi vượt trần take"
watches:
  paths: ["book/manuscript/ch09-phan-tich-kich-ban.md", "book/manuscript/ch13-sinh-shot.md"]
review_after: 90d
---

# PB-02 — Viết lại cảnh khi vượt trần take

## Dấu hiệu nhận biết

Kích hoạt ngay khi xuất hiện **một trong ba dấu hiệu dừng** (Chương 13 §13.4):

1. **Hết ngân sách vòng hoặc chạm trần take:** Shot thường đạt trần mặc định 6 take, cảnh chủ lực chạm trần tối đa 10 take (đã có `DecisionLog`) hoặc không đạt ngưỡng sau 3 vòng thử.
2. **Lỗi nằm ở thiết kế cảnh:** Cảnh đòi hỏi thứ model hiện tại không xử lý ổn định (nhiều người nói cùng khung hình, tương tác tay–vật thể phức tạp, hành động ẩu đả liên tục).
3. **Vượt điểm hòa vốn sửa chữa:** Tổng chi phí dự kiến cho các vòng sinh sửa tiếp theo lớn hơn chi phí viết lại cảnh và sinh mới từ đầu.

## Quy trình xử lý

1. **Dừng sinh ngay lập tức:** Ngừng mọi lượt sinh mới cho shot đang kẹt. Không chia nhỏ prompt hoặc đổi tham số lặt vặt để né bộ đếm take trên sổ cái.
2. **Chẩn đoán tầng cấu trúc:** Đối chiếu các take `reject` gần nhất trong `GenerationRun` để xác định bẫy cảnh đang cản trở (hai mặt chung khung, cận tay cầm vật nhỏ, chữ viết trong cảnh, chuyển động vật lý phức tạp).
3. **Quay về GĐ2 (Kịch bản mới) để thiết kế lại cảnh:** Đạo diễn AI sửa kịch bản và shot list theo các kỹ thuật an toàn cho AI (Chương 9 & 13):
   - Tách cảnh đối thoại hai người thành chuỗi *shot / reverse-shot* hoặc góc qua vai (*over-the-shoulder*), mỗi khung chỉ khóa nhận dạng một nhân vật chính.
   - Dùng thoại *off-screen* hoặc *reaction shot* của người nghe cho các câu thoại dài hoặc khó khớp khẩu hình.
   - Tách cảnh hành động mạnh thành chuỗi shot đơn (mỗi shot đúng một động tác, một nhân vật rõ nét) và dùng *insert shot* che phần tiếp xúc trực tiếp giữa hai người.
   - Giữ cảnh đông người ở góc toàn cảnh ngắn (2–3 giây), không ai nói, mọi ánh nhìn hướng về một tâm điểm; nếu cần cận cảnh thì tách từng nhân vật.
4. **Đồng bộ lại chuỗi đầu vào:** Cập nhật `Scene`, `Shot` và đồng bộ nhịp `Animatic` ở GĐ4 nếu có thay đổi về thời lượng hoặc số lượng shot. Chạy `tc cost guard` trước khi mở lại GĐ6.

## Phương án dự phòng

- Nếu lỗi chỉ là trôi nhẹ màu sắc, ánh sáng hoặc chi tiết trang phục nhỏ trong khi bố cục và diễn xuất đã đạt, ưu tiên đi qua thang bậc vá ở [PB-04](pb-04-sinh-lai-shot-hong.md) trước khi hủy để viết lại cảnh.
- Nếu nguyên nhân do ảnh mốc nhân vật thiếu góc nhìn hoặc quá phức tạp khiến nhiều cảnh cùng hỏng, chuyển sang quy trình thay ảnh mốc ([PB-03](pb-03-thay-anh-moc.md)).

## Thẩm quyền và leo thang

- Mọi thao tác mở khóa kịch bản hoặc shot list đã ở trạng thái `locked` đều phải do Đạo diễn AI thực hiện và ghi rõ lý do mở khóa vào `AuditLog`.
- Việc mở trần từ 6 lên tối đa 10 take cho cảnh chủ lực chỉ hợp lệ khi có `DecisionLog` do người duyệt ký trước take thứ 7. Nếu cảnh chủ lực vẫn hỏng sau 3 vòng thử, chủ dự án phải quyết định đổi hướng cảnh hoặc dừng phim.

## Bản ghi sổ cái bắt buộc

- `GenerationRun`: ghi đầy đủ các take hỏng với `verdict: reject` và lý do cụ thể.
- `Defect`: ghi nhận bẫy cảnh hoặc giới hạn thiết kế làm tắc shot.
- `DecisionLog` và `AuditLog`: ghi lý do mở khóa kịch bản (`locked` → `draft`) và phương án viết lại.
