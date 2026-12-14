# Accessibility Statement

Cam kết tiếp cận của tangerine-cut — áp cho website, tài liệu và CLI.

## Phạm vi và mục tiêu

| Bề mặt | Mục tiêu |
|---|---|
| `website/` (landing công khai) | WCAG 2.1 mức AA |
| Tài liệu (README, book, playbooks, `.vanguard/docs/`) | Cấu trúc heading đúng, link có văn bản rõ nghĩa, hình có `alt` |
| CLI `tangerine` | Thông báo bằng văn bản tự nghĩa được; không phụ thuộc màu một mình |

## Đã làm trên website

- Điều hướng bàn phím: `:focus-visible` có outline 2px tông vàng, mọi CTA
  đều focus được; `scroll-padding-top` để anchor không bị nav che.
- Tôn trọng `prefers-reduced-motion`: tắt toàn bộ animation/transition
  (banner breathe, float, đếm số, reveal).
- Phần chuyển đổi giá dùng `<button>` với `aria-pressed`; vùng kết quả có
  `aria-live="polite"` để screen reader đọc khi số thay đổi.
- Icon trang trí là SVG `aria-hidden`; nội dung SVG hero có `alt` văn bản.
- Hierarchy ngữ nghĩa: một `<h1>`, các `<section>` theo `<h2>`;
  `lang="vi"` khai báo đúng ngôn ngữ.
- Tương phản: chữ chính `#F4F4F6` và chữ phụ `#9C9CA6` trên nền `#141418`
  đều đạt AA (≥4.5:1).

## Hạn chế đã biết

- Hiệu ứng hero (đĩa quýt trôi + radial glow) purely decorative — đã tắt
  được qua reduced motion, nhưng chưa có nút pause riêng.
- Tài liệu tiếng Việt có lúc trộn thuật ngữ tiếng Anh chưa thống nhất
  (sổ cái/ledger, cổng duyệt/gate) — đang chuẩn hoá dần trong `book/`.
- CLI bitmask `tangerine health` dùng thêm ký hiệu glyph để không phụ thuộc
  màu, nhưng output chưa có chế độ `--plain` chính thức.

## Báo cáo rào cản tiếp cận

Gặp rào cản → mở
[Issues](https://github.com/Stellarhold170NT/tangerine-cut/issues) với nhãn
`accessibility`, ghi: trang/tệp, trình assistive (nếu có), kỳ vọng mong muốn.
Rào cản tiếp cận **không** dùng kênh [SECURITY.md](SECURITY.md) trừ khi nó
là lỗ hổng bảo mật. Phản hồi trong vòng 7 ngày; sửa theo mức độ ưu tiên
(rào cản chặn nội dung chính được xử lý trước).
