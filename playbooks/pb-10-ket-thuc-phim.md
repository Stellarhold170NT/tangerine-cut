---
id: playbook-10
schema: document
watches:
  paths:
    - "book/manuscript/ch15-qc-phat-hanh.md"
    - "book/manuscript/ch17-do-luong.md"
  review_after: 90d
---

# PB-10 — Kết thúc và lưu trữ phim

## Dấu hiệu nhận biết

Toàn bộ các tập của dự án đã vượt qua QC ba cổng ở GĐ8, hoàn tất xuất bản ghi `DistributionVersion` và phân phối ở GĐ9, không còn lỗi `BLOCKER` hoặc yêu cầu chỉnh sửa phát sinh đang mở.

## Quy trình xử lý

1. **Kiểm tra điều kiện đóng sổ:** Chạy `tangerine ledger validate --full`, `tangerine assets verify` và `tangerine health` để bảo đảm toàn bộ sổ cái hợp lệ, các đường dẫn `media://` khớp mã `sha256` và không còn cảnh báo lỗi hệ thống.
2. **Đối soát tài chính cuối kỳ:** Đối chiếu tổng chi phí thực tế từ toàn bộ `GenerationRun` (kể cả các take `reject`) với ngân sách được cấp trong `Project` và sao kê nền tảng. Tính toán chi phí thực tế trên mỗi phút dùng được và tỷ lệ `keep` theo từng model và loại cảnh.
3. **Đóng gói lưu trữ dài hạn:** Chuyển toàn bộ file gốc (character sheet, location plate, bản ghi thoại sạch, project dựng, bản master không nén và bản phát hành) vào kho lưu trữ dài hạn; giữ nguyên nguyên tắc chỉ lưu tham chiếu `media://` và `sha256` trong sổ cái Git.
4. **Rút bài học vận hành:** Tổng hợp các `Defect` lặp lại nhiều lần, chênh lệch dự toán theo từng giai đoạn và hiệu suất thực tế của model để đề xuất cập nhật cho cẩm nang hoặc bảng cấu hình mặc định.

## Phương án dự phòng

- Nếu còn các lỗi `MINOR` hoặc `MAJOR` đã được chấp nhận bằng `DecisionLog` nhưng chưa kịp xử lý triệt để, giữ nguyên trạng thái lịch sử của các bản ghi đó trong sổ cái để phục vụ truy vết về sau, không xóa bỏ hay sửa lùi lịch sử.

## Thẩm quyền và leo thang

- Lệnh đóng dự án (`Project` chuyển sang trạng thái hoàn thành) bắt buộc phải có `Approval` xác nhận của chủ dự án sau khi đã hoàn tất đối soát tài chính và kiểm tra đủ hồ sơ pháp lý của Cổng 3.

## Bản ghi sổ cái bắt buộc

- `DistributionVersion`: đầy đủ bản ghi phát hành cho từng kênh kèm nhãn AI và liên kết lưu trữ.
- `Approval`: chữ ký đóng dự án của chủ dự án.
- `AuditLog`: ghi nhận hoàn tất đóng sổ và lưu trữ.
