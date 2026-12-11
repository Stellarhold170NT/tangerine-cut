# Cài đặt và cấu hình `tangerine-cut`

## 1. Yêu cầu môi trường

- **Bắt buộc khi sử dụng:** `Node.js >= 20` (sử dụng mô-đun SQLite tích hợp `node:sqlite`) và `Git`.
- **Cần thêm khi đóng góp mã nguồn:** `Python 3` (để chạy `scripts/commitlint.py`), `gitleaks` (cho Git hook `.githooks/pre-commit`) và CLI `vanguard` (dành cho người duyệt xác nhận tài liệu).

## 2. Hai chế độ làm việc

`tangerine` tự động phân biệt vị trí cài gói (`PKG_ROOT`) và thư mục chứa dữ liệu dự án (`WORK_ROOT`):

1. **Chế độ người dùng cuối (`end-user`):** Bạn cài gói toàn cục một lần bằng `npm install -g .`, sau đó mở bất kỳ thư mục dự án phim riêng nào để chạy `tangerine init`. CLI tự động đọc 17 JSON Schema, cẩm nang 24 chương, 11 playbook, danh mục model (`catalog/models.yaml`) và tài liệu pháp lý (`catalog/legal/`) từ gói đã cài. Toàn bộ dữ liệu phát sinh của phim (`ledger/projects/`, `catalog/snapshots/`, `catalog/views/`, `db.sqlite`, `classification.yaml`) được lưu tách biệt ngay trong thư mục dự án của bạn.
2. **Chế độ phát triển trực tiếp (`dev-in-repo`):** Bạn chạy lệnh `tangerine` ngay bên trong thư mục clone của repo `tangerine-cut`. Toàn bộ file dữ liệu runtime phát sinh (`db.sqlite`, `ledger/projects/`, `catalog/snapshots/`, `classification.yaml`) đều đã được khai báo trong `.gitignore` để không lẫn vào lịch sử Git của repo.

Nếu đứng từ thư mục khác muốn thao tác lên một workspace cụ thể, đặt biến môi trường `TANGERINE_HOME` trỏ về đường dẫn workspace đó.

## 3. Cài đặt và cấu hình từng AI harness

Khởi tạo workspace mới kèm tích hợp harness trong một lệnh:

```bash
tangerine init --harness <antigravity|claude|codex|opencode|all> [--scope global|local]
```

Để bổ sung hoặc cập nhật file cấu hình harness cho workspace đã khởi tạo (không chạm vào dữ liệu trong `ledger/` và `catalog/`), dùng lệnh:

```bash
tangerine harness add <antigravity|claude|codex|opencode|all> [--scope global|local]
```

Chi tiết thành phần được cài cho từng công cụ:

### Antigravity và Gemini

- **Phạm vi toàn cục (`--scope global`, mặc định):** Cài plugin `tangerine-cut` vào `~/.gemini/config/plugins/tangerine-cut/`. Thư mục plugin gồm `plugin.json`, `rules/AGENTS.md` (gộp luật bất biến và vai điều phối `wutang`), 11 file định nghĩa vai trong `agents/` và 7 skill trong `skills/` (`tangerine-cut`, `viet-prompt`, `tc-start`, `tc-episode`, `tc-shot`, `tc-review`, `tc-attest`).
- **Phạm vi cục bộ (`--scope local`):** Cài cùng bộ cấu hình vào `<workspace>/.agents/` để dùng riêng trong thư mục dự án đó.
- **Kiểm tra sau cài đặt:** Chạy `agy plugin list` hoặc kiểm định chặt bằng `agy plugin validate <đường-dẫn-plugin> --strict`. Ngoài ra, file `.gemini/settings.json` trong repo cũng cấu hình sẵn `"contextFileName": "AGENTS.md"` cho Gemini CLI.

### Claude Code

- Khi chạy trên chế độ người dùng cuối, lệnh cài đặt chép `.claude/agents/` (11 agent trỏ về nguồn `agents/`), manifest `.claude-plugin/plugin.json`, `agents/`, `skills/` và `commands/` vào thư mục dự án.
- Khi làm việc trực tiếp trong repo, Claude Code tự nạp `.claude/agents/*.md` và giữ tách bạch với `AGENTS.md`.

### Codex

- Nạp `.codex-plugin/plugin.json`, `AGENTS.md` và thư mục `skills/`. Ở chế độ người dùng cuối, các file trong `commands/tc-*.md` cũng được biên dịch tự động sang `skills/tc-*/SKILL.md` để Codex gọi trực tiếp dưới dạng skill.

### OpenCode

- Nạp `.opencode/opencode.json` và `AGENTS.md`, đồng thời tự động sinh ba thư mục cấu hình chuẩn cho OpenCode:
  - `.opencode/agent/`: `wutang` đăng ký `mode: primary` (chọn trực tiếp trong giao diện) và 10 vai `tc-*` đăng ký `mode: subagent` (gọi qua `@mention`).
  - `.opencode/skill/`: toàn bộ kỹ năng trong `skills/`.
  - `.opencode/command/`: 5 lệnh `/tc-*` gắn sẵn điều phối viên `wutang`.

## 4. Biến môi trường và cấu hình bảo mật cục bộ

| Biến / File | Giá trị mặc định | Ghi chú sử dụng |
|---|---|---|
| `TANGERINE_HOME` | Thư mục hiện tại (`cwd`) | Ghi đè `WORK_ROOT` để CLI đọc và ghi sổ cái của một dự án khác |
| `TC_MEDIA_ROOT` | `<WORK_ROOT>/.media-root` | Thư mục gốc chứa file video/ảnh/âm thanh thật cho lệnh `tangerine assets verify` |
| `TC_SNAPSHOTS_DIR` | `<WORK_ROOT>/catalog/snapshots` | Ghi đè thư mục lưu snapshot giá theo ngày `YYYYMMDD/<provider>.yaml` |
| `TC_VIEWS_DIR` | `<WORK_ROOT>/catalog/views` | Ghi đè thư mục xuất bảng giá dẫn xuất `prices.md` và `prices.json` |
| `classification.yaml` | `<WORK_ROOT>/classification.yaml` | Chứa `client_patterns` và `client_domains`; thiếu file này khi commit trong repo sẽ bị hook chặn |

## 5. Khắc phục các lỗi cài đặt thường gặp

- **`tangerine init` báo lỗi workspace đã khởi tạo (exit code 2):** Lệnh `init` chỉ chạy một lần để tránh ghi đè dữ liệu. Hãy chuyển sang chạy `tangerine harness add <tên-harness>` để cập nhật tích hợp AI harness.
- **Đã cài plugin nhưng chưa thấy `/tc-review` hoặc `/tangerine-cut` trong menu chat:** Mở lại cửa sổ workspace, mở một phiên chat mới hoặc kiểm tra danh sách plugin đang bật bằng `agy plugin list`.
- **Commit trong repo bị chặn vì thiếu `classification.yaml` hoặc `gitleaks`:** Khởi tạo workspace bằng `tangerine init` để sinh file mẫu `classification.yaml` và cài đặt công cụ `gitleaks` vào `PATH` hệ thống.
