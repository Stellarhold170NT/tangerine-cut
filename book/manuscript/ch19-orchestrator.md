---
chapter: ch19
title: "Orchestrator — điều phối trên sổ cái"
source_chapters: [ch19]
anchors: [S19]
watches:
  paths:
    - "knowledge/feeds/pipeline/**"
review_after: 120d
---

# ch19 — Orchestrator: điều phối trên sổ cái

> Orchestrator **không nhớ trạng thái trong hội thoại** — trạng thái nằm trong sổ
> cái. Hội thoại tắt, phiên mới mở, đọc Project là biết đang đứng ở đâu.

## 19.1 Bốn cơ chế điều phối

1. **Trạng thái trong sổ cái:** Project chứa cửa ải hiện tại, checkpoint từng GĐ,
   hiến chương (mục tiêu, định nghĩa xong, phân bổ ngân sách, ngoài phạm vi, ràng
   buộc cứng). Đầu mỗi phiên đọc Project để quyết định việc tiếp theo.
2. **Điều phối theo bảng, không theo cảm tính:** GĐ → vai theo Bảng 8.2; mọi GĐ có
   yếu tố chi phí → cost-advisor đối chiếu trước khi trình; sự cố → playbook.
3. **Giao việc theo hợp đồng chuẩn** — 6 trường bắt buộc: nhiệm vụ; bản ghi cần đọc;
   bản ghi cần sửa; tiêu chí xong; ràng buộc; skill liên quan. Thiếu trường → không giao.
4. **Mọi việc kết thúc bằng một trạng thái:** `DONE / DONE_WITH_CONCERNS / BLOCKED /
   NEEDS_CONTEXT`, ghi vào AuditLog. BLOCKED không bỏ qua; cấm lặp lại cùng một cách
   đã BLOCKED quá 2 lần; concern về tính đúng đắn xử lý trước khi mở GĐ sau.

## 19.2 Vai trong đội

Ba vai chủ trì: Đạo diễn AI (GĐ1, 2, 4; Cổng 2), Kỹ sư prompt & asset (GĐ3, 5, 6 —
không ký Cổng 3), Biên tập viên (GĐ7; Cổng 1 không tự duyệt bản dựng của mình). Hỗ
trợ ngang: Producer, cost-advisor, risk-officer, agent kiểm tra độc lập.

## 19.3 Cố vấn trả lời thế nào

Cấu trúc cố định: **tình hình hiện tại** (từ sổ cái) → **phương án** (kèm chi phí,
rủi ro) → **khuyến nghị + lý do** → **việc cần người quyết**. Cố vấn ghi sổ; con
người quyết và chi tiền.
