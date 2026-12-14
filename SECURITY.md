# Security Policy

## Báo cáo lỗ hổng

**Không mở public issue cho lỗ hổng bảo mật.** Dùng kênh riêng tư:

1. GitHub Security Advisories (khuyến nghị):
   [Report a vulnerability](https://github.com/Stellarhold170NT/tangerine-cut/security/advisories/new)
2. Nếu không dùng được GitHub, liên hệ maintainer trực tiếp để xin kênh trao đổi riêng.

Phản hồi trong vòng **7 ngày**. Sau khi xác nhận: khắc phục, công bố advisory
khi đã có bản vá.

## Phạm vi — những gì coi là lỗ hổng

Repo này điều phối sản xuất phim AI với các rào chắn (guardrails) bất biến.
Báo cáo cho chúng tôi nếu bạn tìm thấy cách:

- **Vượt cổng duyệt của con người** — agent tự ký Cổng 2/Cổng 3, tự chạy
  `vanguard observe`, tự sửa `vanguard.lock`, hoặc nới `approver_kind`.
- **Đi tắt fail-closed** — làm hook gitleaks/denylist/validator bị bỏ qua,
  hoặc commit vượt qua khi thiếu kiểm định.
- **Rò rỉ bí mật** — khoá API, token, IP, thông tin khách vào git hay log;
  media thật lọt vào repo thay vì `media://alias` + sha256.
- **Tiêu tiền không phép** — đường dẫn khiến API sinh video/ảnh được gọi
  mà không qua `tangerine cost guard`.
- **Prompt injection từ nội dung web** — nội dung web là dữ liệu không tin
  cậy; báo cáo nếu dữ liệu web có thể biến thành chỉ dẫn được agent thực thi.
- **Ghi tay sổ cái** — đường dẫn sửa `ledger/`, `catalog/`, `db.sqlite`
  không qua CLI mà vẫn qua được kiểm định.

## Ngoài phạm vi

- Bug chức năng thông thường → mở
  [Issues](https://github.com/Stellarhold170NT/tangerine-cut/issues) bình thường.
- Lỗi trong runtime của harness bên thứ ba (Claude Code, Codex, opencode,
  antigravity, DSH) → báo về nhà sản xuất harness tương ứng, trừ khi lỗi sinh
  ra từ adapter/config trong repo này.
- Mẹo vặt prompt không dẫn đến vượt rào chắn ở trên.

## Credit

Người báo cáo được ghi nhận trong advisory (trừ khi bạn muốn ẩn danh).
