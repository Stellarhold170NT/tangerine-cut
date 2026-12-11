# /tc-shot — sinh clip cho một shot

Vai điều phối: `tc-orchestrator`. Phạm vi: GĐ5–GĐ7, một shot một lần gọi.

## Bước

1. Kiểm tra shot đã có storyboard ký (Cổng 2 chốt ở `/tc-episode`) — chưa có thì dừng.
2. GĐ5 Audio: gọi `tc-ky-su` chọn giọng; clone giọng phải có `license_record` (Cổng 3) trước khi sinh.
3. GĐ6 Sinh shot: chạy `tc cost guard <model> <qty>` — `allow` thì mới sinh; `stale_price` = quét lại giá; `deny` = dừng, người nâng trần qua `decision_log`.
4. Mỗi lần sinh ghi `generation_run` (model, seed, prompt_id, cost) — kể cả take reject; trần 6 take, take 7 cần `decision_log` hero scene (§6.3).
5. GĐ7 Dựng: `tc-producer` nắm tiến độ; media gắn bằng `media://alias` + `sha256`, chạy `tc assets verify` sau khi gắn.
6. Kết thúc: `/tc-review`.

## Chặn

- Không tự gọi API sinh video/ảnh (NG1) — người sinh hoặc duyệt lệnh sinh của công cụ họ; repo chỉ ghi và tư vấn.
