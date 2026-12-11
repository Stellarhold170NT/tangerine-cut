---
id: playbook-11
schema: document
watches:
  paths:
    - "catalog/legal/**"
    - "book/manuscript/ch07-phap-ly.md"
    - "book/manuscript/ch15-qc-phat-hanh.md"
    - "book/manuscript/ch21-checklist.md"
  review_after: 90d
---

# PB-11 — Thu hồi đồng thuận hoặc gỡ bản phát hành

## Dấu hiệu nhận biết

Người cho mượn giọng nói hoặc hình ảnh rút lại văn bản đồng thuận, phát sinh khiếu nại bản quyền từ bên thứ ba (nội dung, nhạc, hình ảnh), hoặc nền tảng phát hành gửi thông báo gỡ bỏ (*takedown*) hay cảnh báo vi phạm chính sách AI/quảng cáo sau khi sản phẩm đã xuất bản ở GĐ9.

## Quy trình xử lý (Kịch bản ứng phó 7 bước — Chương 7 §7.6.1)

Không phản ứng cảm tính, không tranh cãi công khai và không xóa vội dữ liệu nguồn trước khi lưu bằng chứng.

1. **Phân loại sự cố:** Xác định đúng một trong ba nhóm để đi đúng kênh pháp lý:
   - **Khiếu nại bản quyền (ví dụ DMCA):** Có cơ chế phản thông báo (*counter-notice*) nếu đủ bằng chứng độc lập; lưu ý bên khiếu nại sai cũng có thể chịu trách nhiệm.
   - **Vi phạm chính sách AI hoặc thiếu nhãn disclosure:** Không có *counter-notice*, chỉ xử lý qua quy trình kháng nghị nội bộ của nền tảng.
   - **Vi phạm chính sách quảng cáo:** Ảnh hưởng trực tiếp đến tài khoản quảng cáo, cần xử lý tách biệt với nội dung tự nhiên.
2. **Đóng băng bằng chứng trước khi gỡ:** Chụp lại toàn bộ bài đăng, thời điểm, mã creative, thông báo từ nền tảng và đơn quảng cáo liên quan trước khi thực hiện thao tác ẩn hoặc xóa.
3. **Dừng chi tiêu quảng cáo và ngừng phân phối ngay lập tức:** Tắt toàn bộ chiến dịch quảng cáo gắn với creative đang tranh chấp và ẩn/gỡ tập phim trên các kênh liên quan; không tiếp tục đổ ngân sách vào tài sản đang có rủi ro pháp lý.
4. **Đối chiếu tầng lỗi trên hồ sơ quyền:** Kiểm tra nội dung bị khiếu nại thuộc tầng nào (tên, chi tiết nhận diện, trình tự cảnh, lời thoại, giọng nói, nhạc nền hay nhãn AI) so với `LicenseRecord` của Cổng 3.
5. **Thông báo đối tác (nếu thuộc Nhánh B):** Báo ngay cho bên cấp quyền nếu hợp đồng có nghĩa vụ thông báo sự cố bản quyền.
6. **Cập nhật sổ cái không xóa lịch sử:** Tạo bản ghi `DistributionVersion` mới mang trạng thái `revoked` tham chiếu bản phát hành cũ cho từng kênh đã gỡ; đồng thời tạo `LicenseRecord` đính chính có trường `supersedes` trỏ về bản ghi quyền cũ kèm bằng chứng yêu cầu gỡ.
7. **Quyết định hướng xử lý và bảo vệ tài khoản:** Dựa trên độ vững của hồ sơ độc lập (clean-room / hợp đồng quyền) để chọn gửi phản thông báo hoặc tái tạo lại phần vi phạm. Luôn tính đến giới hạn số lần vi phạm (*strike*) của tài khoản nền tảng — không đánh cược cả tài khoản cho những vụ tranh chấp nhỏ.

## Phương án dự phòng (Tái phát hành sau khi khắc phục)

Nếu dự án cần phát hành lại tập phim sau khi thay thế thành phần vi phạm (ghi giọng mới ở GĐ5, thay nhạc hoặc dựng lại cảnh ở GĐ7), bản dựng mới bắt buộc phải đi qua kiểm tra lại toàn bộ **7 dòng bằng chứng của Cổng 3** (Chương 21 Bảng 21.4):

1. Nguồn kịch bản hợp lệ (nhánh quyền A/B/C và hồ sơ clean-room nếu có).
2. Quyền thương mại đầu ra của các model hình ảnh/video (`ModelSnapshot`).
3. Quyền thương mại của dịch vụ giọng nói và văn bản đồng thuận (nếu mô phỏng giọng người thật).
4. Giấy phép thương mại cho từng bản nhạc và hiệu ứng âm thanh.
5. Xác nhận không xâm phạm nhân dạng người thật và không còn watermark/logo trái phép.
6. Nhãn công bố nội dung AI (*disclosure*) đúng chuẩn nền tảng và pháp luật hiện hành.
7. Thông số đóng gói khớp từng kênh trên `DistributionVersion` mới.

## Thẩm quyền và leo thang

- Mọi quyết định thu hồi bản phát hành, gửi *counter-notice*, đính chính `LicenseRecord` hoặc ký duyệt tái phát hành đều bắt buộc do người thật (Đạo diễn AI, chủ dự án hoặc cán bộ pháp lý) trực tiếp ký duyệt (`approver_kind: human`).
- Nguyên tắc *append-only* ("không xóa lịch sử") chỉ áp dụng cho dữ liệu sổ cái nhằm bảo toàn dấu vết kiểm toán; không được dùng nguyên tắc này để trì hoãn việc gỡ bỏ sản phẩm phát hành vi phạm quyền.
- Đưa toàn bộ sự cố vào cuộc họp lỗi tuần (Chương 15); nếu nguyên nhân thuộc về quy trình, cập nhật ngay biểu mẫu thẩm định thay vì chỉ vá riêng một tập phim.

## Bản ghi sổ cái bắt buộc

- `DistributionVersion`: bản ghi mới với trạng thái `revoked` cho từng kênh đã gỡ.
- `LicenseRecord`: bản ghi đính chính (`supersedes`) kèm `evidence_ref` về thông báo thu hồi hoặc khiếu nại.
- `DecisionLog` và `AuditLog`: ghi nhận thời điểm dừng quảng cáo, bằng chứng đã gỡ trên từng kênh và quyết định xử lý cuối cùng.
- `Defect`: lưu nguyên nhân gốc để rà soát trong họp lỗi tuần.
