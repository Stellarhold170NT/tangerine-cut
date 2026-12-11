---
name: tc-shot
description: "Điều phối sản xuất từ GĐ5 đến GĐ7 — tạo giọng thoại, kiểm tra cost guard, sinh shot I2V và dựng bản nháp hậu kỳ."
---

# /tc-shot — GĐ5 đến GĐ7 (Giọng, Sinh shot và Dựng)

Vai điều phối: `wutang`. Phạm vi: GĐ5 (Giọng & thoại), GĐ6 (Sinh shot) và GĐ7 (Dựng & hậu kỳ).

## Các bước thực hiện

1. **Kiểm tra cửa ải đầu vào:** Xác nhận tập và shot đã có animatic ký Cổng 2 (từ `/tc-episode`) ở trạng thái `approved`. Chưa có thì dừng.
2. **GĐ5 — Giọng & thoại:** Giao `tc-ky-su` tạo `audio_take` cho từng câu thoại; nếu mô phỏng giọng người thật bắt buộc có `license_record` (đồng thuận bằng văn bản) trước khi dùng.
3. **GĐ6 — Sinh shot:** Chạy `tangerine cost guard <model> <qty>`. Chỉ tiếp tục khi trả về `allow` (`stale_price` thì cập nhật giá qua `tangerine price add`; `deny` thì dừng chờ người duyệt nâng trần bằng `decision_log`).
4. **Ghi đủ mọi lượt sinh:** Ghi `generation_run` qua `tangerine ledger add` (model, seed, `prompt_id`, chi phí, `verdict`) kể cả take `reject`. Trần mặc định 6 take; take thứ 7 chỉ được chạy khi có `decision_log` cho cảnh chủ lực (tối đa 10 take). Khi take hỏng, chẩn đoán theo `playbooks/pb-04-sinh-lai-shot-hong.md`.
5. **GĐ7 — Dựng & hậu kỳ:** Giao **`tc-bien-tap`** dựng khớp animatic, chuẩn âm thanh `-16..-14 LUFS`, phụ đề vùng an toàn và chốt `picture lock`. Mọi media gắn qua `media://alias` + `sha256` và kiểm tra bằng `tangerine assets verify`.
6. **Chuyển kiểm duyệt:** Chuyển sang `/tc-review` (GĐ8 — QC ba cổng).

## Điều kiện chặn

- Cấm tự gọi API sinh video/ảnh — người thật duyệt hoặc chạy công cụ tạo sinh; hệ thống chỉ ghi sổ và tư vấn.
