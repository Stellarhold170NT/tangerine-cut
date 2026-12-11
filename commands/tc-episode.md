# /tc-episode — từ ý tưởng tới storyboard được ký

Vai điều phối: `tc-orchestrator`. Phạm vi: GĐ1–GĐ4 (Concept tới Animatic).

## Bước

1. GĐ1 Concept: gọi `tc-dao-dien` đề xuất concept theo kịch bản sách ch03; người chọn một.
2. GĐ2 Đoạn trích: gọi `tc-ky-su` viết beat sheet; **Cổng 2** — đạo diễn là người, ký trong `approval` thì mới qua.
3. GĐ3 Character sheet: gọi `tc-dao-dien` + `tc-ky-su` dựng sheet; bản chuẩn phải có `artifact` approved trước khi khóa (`canonical_sheet_ref` chỉ trỏ artifact approved — validate chặn).
4. GĐ4 Storyboard: dựng animatic + storyboard; **Cổng 2 lần hai** — người ký trước khi sinh shot.
5. Sau mỗi bước: `tc-ban-ghi` ghi `episode`/`scene`/`shot`/`prompt_version`; validate sau mỗi ghi.

## Chặn

- GĐ không mở khi cửa ải trước chưa có `approval` hợp lệ — không nhảy GĐ (§6.1).
- GĐ3 phát sinh chi tiêu: `tc cost guard` phải trả `allow` trước khi gọi bất kỳ thứ gì tốn tiền.
