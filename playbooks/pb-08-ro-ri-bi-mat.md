---
id: playbook-08
schema: document
watches:
  paths:
    - ".gitleaks.toml"
    - "book/manuscript/ch07-phap-ly.md"
  review_after: 90d
---

# PB-08 — Rò rỉ bí mật hoặc khóa API

## Dấu hiệu nhận biết

Hook `gitleaks` chặn commit ở local, pipeline CI báo phát hiện khóa API/token/địa chỉ IP nội bộ, hoặc người vận hành phát hiện thông tin nhạy cảm đã lọt vào lịch sử Git.

## Quy trình xử lý

1. **Thu hồi khóa ngay lập tức:** Chủ sở hữu tài khoản truy cập nền tảng liên quan để vô hiệu hóa hoặc xóa khóa bị lộ trước khi thực hiện bất kỳ thao tác Git nào. Xem như khóa đã bị lộ công khai ngay từ thời điểm được ghi nhận.
2. **Cấp lại khóa mới an toàn:** Tạo khóa mới, nạp vào biến môi trường cục bộ hoặc hệ thống quản lý secrets của CI; tuyệt đối không lưu vào file trong repo.
3. **Làm sạch working tree và kiểm tra phạm vi lọt:** Xóa bỏ chuỗi bí mật khỏi các file đang sửa. Nếu bí mật đã từng được push lên nhánh công khai, tiến hành rà soát toàn bộ các tệp cấu hình, nhật ký sinh và bản ghi sổ cái liên quan để chắc chắn không còn bản sao thứ hai.
4. **Siết chặt bộ lọc:** Kiểm tra nguyên nhân lọt (thiếu rule trong `.gitleaks.toml` hoặc thiếu từ khóa trong `classification.yaml`) và bổ sung mẫu nhận diện tương ứng.

## Phương án dự phòng

- Nếu nhân sự phát hiện không có quyền truy cập trang quản trị để thu hồi khóa, liên hệ trực tiếp chủ tài khoản hoặc quản trị viên hệ thống ngay lập tức để khóa quyền truy cập tạm thời.
- Việc viết lại lịch sử Git (rewrite history) chỉ là biện pháp bổ sung sau khi đã thu hồi khóa thành công, không thay thế cho việc thu hồi.

## Thẩm quyền và leo thang

- Chỉ con người (chủ tài khoản hoặc quản trị viên) mới thực hiện việc thu hồi và cấp lại khóa API; agent không tự xoay khóa và không được phép ghi giá trị khóa vào bất kỳ bản ghi nào (kể cả thông báo lỗi).
- Nếu thông tin bị lộ là dữ liệu khách hàng hoặc nội dung vi phạm thỏa thuận bảo mật, leo thang ngay lên chủ dự án và cán bộ rủi ro để xử lý theo quy định pháp lý.

## Bản ghi sổ cái bắt buộc

- `AuditLog`: ghi nhận thời điểm phát hiện, loại sự cố, thời điểm hoàn tất thu hồi khóa (tuyệt đối không chép lại chuỗi khóa hoặc nội dung nhạy cảm vào trường mô tả).
- `Defect`: ghi nhận lỗ hổng quy trình dẫn đến rò rỉ và biện pháp khắc phục.
