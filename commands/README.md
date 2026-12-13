# commands/ — lệnh slash `/tc-*`

Mỗi lệnh là **mô tả quy trình** (ai làm gì, qua cổng nào, ghi bản ghi nào) — không
phải code. Orchestrator đọc và chạy đúng thứ tự.

| Lệnh | Làm gì | Đọc thêm |
|---|---|---|
| `/tc-start` | mở phim mới: Project + hiến chương + ngân sách + checkpoint GĐ1 (Phân tích tập gốc) | playbook #1, design §6.3 |
| `/tc-episode` | chốt tập: Episode (số, thời lượng, deadline, paywall) | ch03 |
| `/tc-shot` | thiết kế + sinh shot: qua GĐ2 (Kịch bản) tới GĐ6 (Sinh shot), cost guard trước GĐ6 | playbook #4 |
| `/tc-review` | hội đồng tài liệu cho văn bản người nộp | design §6.6 |
| `/tc-council` | hội đồng LLM soạn tài liệu mở rộng cho `book/extensions/` | design §6.6 |
| `/tc-attest` | **chỉ IN** lệnh `vanguard observe` cho người chạy — không tự chạy | design §12 |

(Điền nội dung đầy đủ từng lệnh khi bộ skill chốt — M3. Không tự chế lệnh ngoài bảng.)
