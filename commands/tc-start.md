# /tc-start — khởi tạo dự án

Vai điều phối: `tc-orchestrator`. Không thuộc GĐ nào — chạy trước GĐ1, một lần cho mỗi phim.

## Bước

1. Đọc `AGENTS.md` và `.vanguard/docs/design.md` §2, §6.1 — không đọc đủ không điều phối.
2. Hỏi người 3 thông tin: thể loại + khung thời lượng mỗi tập, trần ngân sách USD/phim, kênh phân phối.
3. Dựng `ledger/projects/<p-id>/project/project.yaml` theo `ledger/schema/project.schema.json`: hiến chương, trần ngân sách, phân bổ thuê bao.
4. Chạy `tangerine ledger validate --full` — sai schema thì sửa, không nới schema.
5. Gọi `tc-ban-ghi` ghi `decision_log` cho quyết định khởi tạo (ai quyết, ngân sách bao nhiêu).
6. Kết thúc bằng lệnh kế: `/tc-episode`.

## Chặn

- Không tạo project khi thiếu trần ngân sách — cổng ngân sách (§6.3) cần nó.
- Không ghi anything vào `catalog/` — giá thuộc quy trình nhập giá (`docs/gia-trich-nguyen-van.md`).
