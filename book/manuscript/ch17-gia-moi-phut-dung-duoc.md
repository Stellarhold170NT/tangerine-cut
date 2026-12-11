---
chapter: ch17
title: "Giá mỗi phút dùng được"
source_chapters: [ch17, ch18]
anchors: [S17]
watches:
  paths:
    - "catalog/sources.yaml"
    - "knowledge/feeds/chi-phi/**"
review_after: 60d
---

# ch17 — Giá mỗi phút dùng được

> Chỉ số trung tâm của quản lý chi phí: giá niêm yết nói dối; **giá mỗi phút dùng
> được** nói thật. Model niêm yết rẻ nhưng bỏ 6/10 take thì đắt hơn model đắt hơn
> nhưng ổn.

## 17.1 Công thức

```
giá mỗi phút dùng được = chi phí sinh (GenerationRun, quy giá theo ModelSnapshot)
                         ÷ số phút output DÙNG ĐƯỢC (đã duyệt qua Cổng 1)
```

Yield (tỷ lệ dùng được) lấy từ lịch sử thật trong sổ cái theo (model, loại cảnh).
Lý do GenerationRun phải ghi cả take hỏng: không có take hỏng thì không tính nổi yield.

## 17.2 Proxy trước chi

Cổng 1 ở GĐ8 là **sau khi tiền đã chi** — muộn cho tư vấn tại GĐ6. Dùng proxy trước
chi: **tỷ lệ `keep` đầu tiên** (`keep / tổng runs GĐ6` theo model, loại cảnh), đổi
sang giá mỗi phút dùng được chính thức sau Cổng 1.

## 17.3 Gói credit / thuê bao

Quy về **giá mỗi credit hiệu dụng**; tách chi phí biên (credit đã mua trong hạn mức)
khỏi chi phí đầy đủ. Cố vấn phải nói rõ đang dùng loại nào — hai con số chênh nhau
rất nhiều và phục vụ hai câu hỏi khác nhau (thêm 1 clip nữa tốn gì vs. tháng này
trả gì).

## 17.4 Độ tươi giá

Mọi con số chi phí gắn với ModelSnapshot có ngày + URL nguồn. Giá quá **7 ngày**:
cần quét lại trước khi tư vấn — cost guard trả `stale_price` kèm giá cũ + tuổi +
lệnh quét. Biến động vượt ±50% hoặc giá 0/âm → cần người xác nhận trước khi thành
snapshot tin cậy.

## 17.5 Đối soát

`tc cost recon` so tổng chi phí tự khai (GenerationRun) với sao kê nền tảng (CSV
nhập hàng tuần). Lệch > 5% hoặc giao dịch không có bản ghi tương ứng → cảnh báo đỏ.

## 17.6 Hậu kiểm quyết định

Với mỗi DecisionLog: so giá mỗi phút dùng được và yield trong hai cửa sổ thời gian
trước/sau quyết định, cùng loại cảnh, **theo giá tại thời điểm đó** (snapshot
as-of) → trả lời phản thực tế "nếu chọn phương án B thì bao nhiêu".
