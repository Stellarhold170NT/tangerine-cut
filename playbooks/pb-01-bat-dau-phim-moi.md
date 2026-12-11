---
id: playbook-01
schema: document
watches:
  paths:
    - "catalog/models.yaml"
    - "catalog/fixtures/**"
    - "book/manuscript/ch03-thi-truong-kiem-tien.md"
    - "book/manuscript/ch18-chi-phi-to-chuc.md"
  review_after: 90d
---

# PB-01 — Khởi tạo phim mới

## Dấu hiệu nhận biết

Chủ dự án yêu cầu mở một phim mới nhưng trong `ledger/projects/` chưa có bản ghi `Project` tương ứng, hoặc `tangerine status` chưa ghi nhận dự án nào đang hoạt động.

## Quy trình xử lý

1. **Kiểm tra trạng thái hệ thống:** Chạy `tangerine health` để bảo đảm sổ cái hợp lệ và bảng giá model trong `catalog/` không quá hạn 7 ngày. Nếu giá quá hạn, chạy `tangerine price current` để xác định nhà cung cấp cần cập nhật trước khi lập dự toán.
2. **Thẩm định Go/No-Go (Chương 3 & 21):** Trước khi mở sổ, chấm đủ 4 trục thẩm định:
   - **Quyền và rủi ro:** Xác định nhánh quyền tổng (Nhánh A nghiên cứu nội bộ không dùng làm asset, Nhánh B nguồn có quyền, hoặc Nhánh C nguyên bản/clean-room), kiểm tra rủi ro bản quyền và chính sách quảng cáo theo nhóm thể loại (Bảng 7.1).
   - **Độ khó kỹ thuật:** Xác định tỷ lệ cảnh cận mặt đối thoại so với cảnh đông người, hành động mạnh hoặc trẻ nhỏ/động vật.
   - **Dự toán chi phí tập chuẩn (Chương 18):** Ước tính chi phí sinh video theo công thức `S × T × R × đơn giá/giây` (trong đó `S` là số shot, `T` là thời lượng trung bình mỗi shot, `R` là hệ số tạo lại — mặc định khởi điểm bằng 3).
   - **Chọn cảnh chủ lực (*hero scene*):** Chọn một cảnh khó nhất của tập 1 (hội tụ cận mặt thoại, tương tác nhân vật và chuyển động) để cấp ngân sách thử riêng theo cảnh trước khi chạy toàn bộ tập.
3. **Lập hiến chương và bản ghi `Project`:** Khai báo mục tiêu, định nghĩa hoàn thành, dải thời lượng mỗi tập, nhánh quyền tổng, phân bổ ngân sách cho từng giai đoạn phát sinh chi phí (GĐ3, GĐ5, GĐ6, GĐ7), phần phân bổ thuê bao cố định (nếu có), phạm vi loại trừ và alias kho lưu trữ media ngoài.
4. **Khởi tạo tập đầu tiên (`Episode`):** Tạo bản ghi `Episode` kèm số tập, thời lượng mục tiêu, hạn chót (`deadline`) và mốc paywall dự kiến (thường quanh tập 8–12 tùy nhịp truyện).
5. **Kiểm tra cổng ngân sách:** Chạy `tangerine cost guard <model> <qty>` cho cấu hình thử nghiệm dự kiến của GĐ1–GĐ3. Chỉ tiếp tục khi lệnh trả về `allow`.
6. **Mở giai đoạn 1 (Phân tích tập gốc):** Tạo bản ghi `Artifact` cho GĐ1 ở trạng thái `draft`, chốt tiêu chí dừng của cảnh chủ lực (tối đa 3 vòng thử; mỗi vòng tối đa 6 take/shot).

## Phương án dự phòng

- Nếu ngân sách dự kiến thấp hơn mức tối thiểu để hoàn thành một tập hoàn chỉnh (tính cả hệ số tạo lại `R`), trình phương án thu hẹp phạm vi (giảm số tập, rút ngắn thời lượng hoặc ưu tiên thể loại ít cảnh đông người) trước khi mở GĐ1. Không khởi tạo dự án theo kiểu vừa làm vừa xin thêm ngân sách.
- Nếu chưa xác định được nhánh quyền hợp pháp cho nguyên tác, giữ `Project` ở trạng thái chuẩn bị và không mở bất kỳ lệnh sinh ảnh hay video nào.

## Thẩm quyền và leo thang

- Hiến chương dự án, kết quả Go/No-Go, trần ngân sách tổng và nhánh quyền tổng bắt buộc do người có thẩm quyền ký xác nhận qua `Approval` và `DecisionLog`.
- Agent không được tự ý nâng trần ngân sách hoặc bỏ qua cảnh báo giá cũ (`stale_price`).

## Bản ghi sổ cái bắt buộc

- `Project`: hiến chương, nhánh quyền tổng và phân bổ ngân sách theo giai đoạn.
- `Episode`: tập đầu tiên kèm hạn chót và mốc paywall dự kiến.
- `Approval` và `DecisionLog`: chữ ký duyệt Go/No-Go và mở dự án.
- `AuditLog`: ghi nhận trạng thái khởi tạo dự án.
