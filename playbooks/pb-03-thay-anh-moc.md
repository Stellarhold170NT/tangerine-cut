---
id: playbook-03
schema: document
watches:
  paths:
    - "book/manuscript/ch10-sinh-anh.md"
    - "book/manuscript/ch11-khoa-nhat-quan.md"
  review_after: 90d
---

# PB-03 — Thay ảnh mốc giữa chừng

## Dấu hiệu nhận biết

Ảnh mốc nhân vật (*character sheet*) hoặc bối cảnh (*location plate*) đã duyệt (`approved`) không còn đáp ứng sản xuất do nhân vật liên tục trôi nhận dạng ở các góc quay mới, ánh sáng/tông màu lệch liên tục so với bối cảnh, hoặc phát sinh yêu cầu thay đổi tạo hình từ chủ dự án.

## Quy trình xử lý

1. **Khoanh vùng phạm vi ảnh hưởng:** Truy vấn toàn bộ `Shot` và `GenerationRun` trong sổ cái đang tham chiếu tới `canonical_sheet_ref` hoặc `location_plate` cũ. Tạm dừng sinh mới cho toàn bộ các shot nằm trong danh sách này.
2. **Đánh số phiên bản tài sản theo quy tắc quản lý code (Chương 11 §11.3):** Không xóa hoặc ghi đè file ảnh mốc cũ. Phân loại mức độ thay đổi để đặt phiên bản mới:
   - **Tăng số nhỏ (`CHAR-ID@v1.0` → `@v1.1`):** Chỉnh trang phục, đạo cụ, vết thương hoặc trạng thái bật/tắt theo cảnh mà không thay đổi gương mặt gốc.
   - **Tăng số lớn (`CHAR-ID@v1.0` → `@v2.0`):** Thay đổi gương mặt, kiểu tóc hoặc vóc dáng cốt lõi.
3. **Thực hiện lại GĐ3b (Khóa nhất quán):** Kỹ sư prompt và asset dựng lại bộ ảnh chuẩn (*anchor set*) gồm 3–4 góc sạch kèm 1 cận mặt trên nền xám trung tính, ít chữ, cùng `PromptVersion` mới (chỉ thêm mới, không sửa bản cũ). Với nhân vật có nhiều trạng thái (sạch, bị thương, đổi trang phục), giữ gương mặt khóa ở v1.0 và tách thành các biến trạng thái riêng.
4. **Phê duyệt lại ảnh mốc:** Đạo diễn AI kiểm tra ảnh mốc mới và ký `Approval` để chuyển sang trạng thái `approved`. Chỉ ảnh đã có chữ ký duyệt mới được nạp vào GĐ6.
5. **Lập danh sách sinh lại (*re-shot list*) có chọn lọc:** Các shot mới bắt buộc dùng phiên bản ảnh mốc mới. Với các shot đã sinh bằng bản cũ, chỉ đưa vào *re-shot list* những shot bị lộ sai lệch nhận dạng khi đặt cạnh nhau trên timeline; chạy `tangerine cost guard` trước khi sinh lại.

## Phương án dự phòng

- Nếu thay đổi chỉ phục vụ một cảnh ngắn (ví dụ thêm áo khoác hoặc đạo cụ cầm tay), tạo biến thể trạng thái (`@v1.1`) thay vì nâng phiên bản lớn (`@v2.0`) cho toàn bộ nhân vật.
- Nếu shot cũ đã sinh từ `@v1.0` vẫn khớp thị giác với cảnh xung quanh và không vi phạm lỗi continuity tại Cổng 1 (GĐ8), lập `DecisionLog` giữ lại để tiết kiệm ngân sách.

## Thẩm quyền và leo thang

- Chỉ Kỹ sư prompt và asset (chủ sở hữu tài sản) được mở khóa tài sản đang `locked` sau khi có chấp thuận của Đạo diễn AI, kèm lý do trong `AuditLog`.
- Mọi ảnh mốc có thay đổi nhận dạng (`@v2.0`) bắt buộc đi qua lại cổng duyệt ảnh mốc của Đạo diễn AI trước khi sinh shot. Nếu chi phí *re-shot list* làm vượt ngân sách GĐ6 hoặc trần dự án, phải trình chủ dự án ký `DecisionLog` nâng trần.

## Bản ghi sổ cái bắt buộc

- `PromptVersion`: phiên bản prompt mới tạo ảnh mốc (append-only).
- `Character` hoặc `Artifact`: bản ghi ảnh mốc phiên bản mới ở trạng thái `approved` kèm `media://` và `sha256`.
- `Approval` và `DecisionLog`: xác nhận duyệt ảnh mốc mới và danh sách *re-shot list*.
- `AuditLog`: ghi vết mở khóa tài sản cũ và thời điểm chuyển phiên bản.
