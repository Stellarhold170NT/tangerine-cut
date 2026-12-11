---
id: playbook-07
schema: document
watches:
  paths:
    - "book/manuscript/ch08-pipeline-so-cai.md"
    - "ledger/schema/**"
  review_after: 90d
---

# PB-07 — Mất và khôi phục dữ liệu

## Dấu hiệu nhận biết

Lệnh `tangerine assets verify` báo thiếu file media tại kho lưu trữ ngoài hoặc sai lệch mã băm `sha256` so với sổ cái; `tangerine ledger validate` báo lỗi tham chiếu đứt gãy; hoặc file `db.sqlite` bị hỏng hoặc không đồng bộ với dữ liệu YAML/JSONL.

## Quy trình xử lý

1. **Xác định lớp dữ liệu bị hỏng:** Phân tách rõ sự cố thuộc lớp chỉ mục (`db.sqlite`), lớp sổ cái (`ledger/`), hay lớp kho media ngoài (`media://`). Không chạy bất kỳ thao tác ghi đè nào trước khi khoanh vùng xong.
2. **Khôi phục theo từng lớp:**
   - Hỏng chỉ mục `db.sqlite` hoặc các view dẫn xuất (`views/`): xóa file dẫn xuất và chạy `tangerine index rebuild` cùng `tangerine price current` để dựng lại hoàn toàn từ file gốc.
   - Hỏng hoặc mất file trong sổ cái (`ledger/`): đối chiếu lịch sử commit trong repo dữ liệu hoặc bản sao lưu gần nhất để khôi phục, sau đó chạy `tangerine ledger validate --full`.
   - Mất hoặc sai `sha256` ở kho media ngoài: khôi phục từ bản sao lưu kho ngoài; chạy lại `tangerine assets verify` để xác nhận toàn bộ các đường dẫn `media://` khớp mã băm.

## Phương án dự phòng

- Nếu một asset media (ảnh mốc, bản thu thoại hoặc clip shot) mất vĩnh viễn và không có bản sao lưu:
  - Dùng `PromptVersion` gốc, seed gốc và `ModelSnapshot` tương ứng được lưu trong `GenerationRun` để tái tạo lại asset gần nhất có thể.
  - Nếu là take từ model không bảo đảm tái tạo tất định theo seed, đánh dấu bản ghi cũ không còn khả dụng và chuyển sang quy trình sinh lại ([PB-04](pb-04-sinh-lai-shot-hong.md)).

## Thẩm quyền và leo thang

- Mọi thao tác khôi phục từ bản sao lưu hoặc tái tạo lại asset đã `approved` phải được ghi nhận vào `AuditLog`.
- Nếu dữ liệu mất liên quan đến bằng chứng quyền (`LicenseRecord`) hoặc chữ ký (`Approval`) của Cổng 3, dừng ngay việc phát hành cho tới khi thu thập lại đủ bằng chứng pháp lý hợp lệ.

## Bản ghi sổ cái bắt buộc

- `Defect`: ghi nhận danh sách asset hoặc bản ghi bị mất/sai mã băm.
- `AuditLog`: ghi lại thời điểm phát hiện, phạm vi thiệt hại và kết quả xác minh sau khi khôi phục (`tangerine ledger validate` và `tangerine assets verify` đều trả về mã thoát 0).
