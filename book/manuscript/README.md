# book/manuscript/ — 24 chương đã chuẩn hoá (M1 điền)

Thư mục này **trống có chủ ý** đến M1. Bản gốc sách nằm ngoài git (`archive/`,
gitignore — dữ liệu dự án). Quy trình chuẩn hoá (§8.2) trước khi một chương được
commit vào đây:

1. Tách thành đơn vị có ID (chương/đoạn), không sửa nội dung khi tách.
2. `classification.yaml` (chủ dự án duyệt, gitignore) quét: tên đơn vị, tên khách,
   số liệu nội bộ → thay bằng `⟨đơn-vị⟩`, `⟨khách-hàng⟩`.
3. Rút bài học ẩn danh: giữ nguyên tắc, bỏ bối cảnh nhận diện.
4. Viết lại theo văn phong kỹ thuật — mỗi nguyên tắc kèm anchor `[S#]`.
5. Quét denylist cục bộ + gitleaks — hai lớp độc lập, cả hai phải sạch.
6. Agent kiểm tra đọc chéo (khác người viết) soát còn sót thông tin nhận diện.
7. Chủ dự án duyệt + `vanguard observe` — bằng chứng nằm ở `vanguard.lock`.

`book/00-index.md` là bản đồ chương → skill; sửa chương phải cập nhật index
cùng một commit.
