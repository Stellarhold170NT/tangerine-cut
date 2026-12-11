# Giá: trích đoạn nguyên văn (§7.2, §7.4)

Mọi giá vào `ModelSnapshot` **phải** có `excerpt` — câu nguyên văn tìm thấy trong bản
thô của nguồn, không diễn giải. Không có excerpt → bị loại.

## Nhập tay (`tangerine price add` — phương án cuối)

Bắt buộc **y như** tầng trang giá: excerpt (trích đoạn/ảnh chụp nguồn) + `verified_by: human`.
Thiếu một trong hai → từ chối.

## Ngưỡng

- Biến động ±50% hoặc giá 0/âm → cần người xác nhận trước khi thành snapshot tin cậy.
- Tuổi snapshot > 7 ngày → `tangerine cost guard` trả `stale_price`; > 14 ngày → 🔴 trong
  `tangerine price current`.
- Quét lại định kỳ hàng tuần (khớp Bảng ModelSnapshot ch08) + bắt buộc trước khi tư vấn.
