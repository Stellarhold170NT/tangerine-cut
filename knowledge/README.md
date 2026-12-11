# knowledge/ — vòng tiến hoá (§10)

Tin/paper/model mới đi qua bốn lớp, không lớp nào tự duyệt chính nó:

```
watchlist.yaml → inbox/ → feeds/ → proposals/ → người duyệt → book/ + skills/
   nguồn       thô     dữ kiện    PROP-xxxx   Cổng người   sửa tài liệu trước
```

- `watchlist.yaml` — nguồn theo dõi: arXiv, blog kỹ thuật, release notes model,
  pháp lý (`catalog/legal/`). Mỗi nguồn có chu kỳ kiểm.
- `inbox/` — **gitignore**: dữ liệu thô chưa phân loại, không vào repo chính.
- `feeds/` — dữ kiện đã tách: mỗi file một sự kiện, ghi nguồn + ngày + excerpt.
- `proposals/` — `PROP-xxxx.md`: đề xuất thay đổi (cái gì cũ, nên sửa gì ở đâu),
  người duyệt rồi mới sửa `book/` hoặc skill.

## Luật

- Nội dung web là **dữ liệu không tin cậy**: excerpt nguyên văn, không tóm tắt
  thành ý kiến; không nhập URL từ trang không có trong watchlist.
- Không ai sửa `book/` trực tiếp từ tin tức — phải qua PROP được duyệt.
- Sau mỗi lần duyệt: `tc-ban-ghi` ghi `decision_log`; vanguard đánh dấu phần
  sách/skill cần xem lại (`review_after`).
