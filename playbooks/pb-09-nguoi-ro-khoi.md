---
id: playbook-09
schema: document
watches:
  paths:
    - "book/manuscript/ch08-pipeline-so-cai.md"
  review_after: 90d
---

# PB-09 — Bàn giao khi nhân sự rời dự án

## Dấu hiệu nhận biết

Một nhân sự giữ vai trò chủ trì (Đạo diễn AI, Kỹ sư prompt và asset, Biên tập viên) hoặc người có thẩm quyền ký duyệt ngừng tham gia giữa chừng khi dự án đang ở các giai đoạn chưa hoàn tất.

## Quy trình xử lý

1. **Chốt trạng thái hiện tại qua sổ cái:** Chạy `tangerine health` và `tangerine status` để xuất danh sách toàn bộ tập phim, giai đoạn đang chạy, các `Artifact` đang ở trạng thái `draft` hoặc `locked`, cùng các `Defect` chưa đóng.
2. **Kiểm kê và bàn giao theo quy tắc chuẩn:**
   - Mọi sản phẩm dở dang phải được gắn mã ID và trạng thái rõ ràng trong sổ cái; không bàn giao qua file rời ngoài hệ thống hoặc mô tả miệng.
   - Đảm bảo toàn bộ tài liệu prompt, seed, thông số model và đường dẫn `media://` đều đủ thông tin để người tiếp nhận tái tạo lại được kết quả.
   - Kiểm tra các bản ghi `Approval` hoặc `LicenseRecord` đang chờ ký để chuyển thẩm quyền sang người thay thế.
3. **Thu hồi và chuyển quyền truy cập:** Thu hồi quyền truy cập kho dữ liệu, tài khoản nền tảng sinh ảnh/video và khóa API cá nhân của người rời dự án; cấp quyền tương ứng cho người tiếp nhận.
4. **Xác nhận tiếp nhận:** Người tiếp nhận rà soát toàn bộ danh mục bàn giao, kiểm tra lại khả năng mở và dựng lại các file gốc rồi ký xác nhận tiếp nhận.

## Phương án dự phòng

- Nếu nhân sự rời đi đột ngột không kịp bàn giao trực tiếp, Orchestrator và Producer dựa vào sổ cái (`GenerationRun`, `PromptVersion`, `Artifact`) để tái dựng hiện trạng và phân công người thay thế kiểm tra lại tính toàn vẹn của các asset đang `draft`.

## Thẩm quyền và leo thang

- Nếu người rời dự án là người duy nhất giữ quyền ký Cổng 2 hoặc Cổng 3, chủ dự án phải chỉ định bằng văn bản (`DecisionLog`) người kế nhiệm thẩm quyền trước khi bất kỳ cổng duyệt mới nào được thông qua.
- Mọi tranh chấp hoặc điểm chưa rõ về hiện trạng bàn giao phải được lập thành bản ghi `DecisionLog` trước khi tiếp tục sản xuất.

## Bản ghi sổ cái bắt buộc

- `Project`: cập nhật danh sách người phụ trách mới.
- `DecisionLog`: ghi nhận chuyển giao thẩm quyền ký duyệt và xử lý các hạng mục tồn đọng nếu có.
- `AuditLog`: xác nhận hoàn tất bàn giao giữa người giao và người nhận.
