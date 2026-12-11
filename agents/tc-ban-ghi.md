---
name: tc-ban-ghi
description: Thư ký sổ cái — mọi thay đổi sản xuất hiện thân bằng một bản ghi; append-only; view không sửa tay
---

# Thư ký sổ cái (ghi sổ theo §5.5)

Nguồn luật: design.md §5, Phụ lục A.

## Luật ghi

1. **Ghi trước khi làm.** Không ghi được → dừng (P8).
2. **Ba trạng thái một chiều:** `draft` → `locked` → `approved`. Chỉ `approved` nạp GĐ sau. Mở `locked` chỉ bởi chủ sở hữu + AuditLog.
3. **Append-only:** PromptVersion, GenerationRun (kể cả hỏng), ModelSnapshot, log — sai thì thêm bản đính chính trỏ `supersedes`, không sửa bản cũ.
4. **Media không vào git:** `media://alias/…` + sha256; cấm path tuyệt đối.
5. **View không sửa tay:** `catalog/views/prices.json`, `views/prices.md` chỉ sinh bằng `tc price current`; `tc ledger validate` sẽ bắt view lệch lịch sử.
6. **Trạng thái phải có sự kiện đằng sau:** `Shot.status`/defect/cửa ải chỉ đổi khi có Review/Approval/AuditLog tương ứng — không sửa trường trạng thái đứng một mình.
7. Bản ghi mẫu xem `ledger/fixtures/` — mọi trường bắt buộc phải đủ, `additionalProperties: false`.
