# Đóng góp mã nguồn, tri thức và phát hành

## 1. Cấu trúc thư mục repository

```text
tangerine-cut/
├── bin/                   # Điểm vào CLI `tangerine`
├── src/                   # Logic lệnh CLI (init, ledger, index, price, cost, health, status, assets, validate)
├── ledger/schema/         # 17 JSON Schema hợp đồng dữ liệu sổ cái
├── catalog/               # Danh mục model (models.yaml), nguồn tham khảo, pháp lý (legal/) và view prices.md
├── book/manuscript/       # Cẩm nang 24 chương về sản xuất phim AI
├── playbooks/             # 11 playbook xử lý sự cố vận hành
├── agents/                # Định nghĩa gốc cho 11 AI agent (wutang và 10 vai chuyên môn tc-*)
├── commands/              # 5 quy trình lệnh slash (/tc-start, /tc-episode, /tc-shot, /tc-review, /tc-attest)
├── skills/                # Bộ kỹ năng chuẩn Agent Skills (tangerine-cut, viet-prompt)
├── .claude/, .codex-plugin/, .opencode/, .gemini/  # Cấu hình tích hợp theo từng AI harness
├── test/                  # Unit/integration test và fixtures mẫu cho schema, init, catalog
├── eval/                  # Bộ kịch bản kiểm chứng hành vi bất biến của hệ thống
├── scripts/               # Công cụ phụ trợ (commitlint.py, gen-schemas)
└── .vanguard/             # Hợp đồng thiết kế (docs/design.md), quy tắc commit và cấu hình theo dõi tài liệu
```

## 2. Thiết lập môi trường phát triển

1. Clone repository và cài đặt phụ thuộc:

   ```bash
   git clone https://github.com/Stellarhold170NT/tangerine-cut
   cd tangerine-cut
   npm install
   npm link
   ```

2. Bật bộ Git hook kiểm soát an toàn ngay sau khi clone:

   ```bash
   git config core.hooksPath .githooks
   ```

3. Khởi tạo workspace cục bộ (lệnh này tạo `classification.yaml` và `db.sqlite` đã được `.gitignore` loại trừ):

   ```bash
   tangerine init
   ```

4. Điền các từ khóa nhạy cảm cần chặn trước khi commit vào `classification.yaml`. Tuyệt đối không đưa file này hoặc bất kỳ bí mật/API key nào lên Git.

## 3. Quy trình kiểm thử và đồng bộ harness

Chạy đầy đủ các lệnh kiểm tra trước khi tạo commit:

```bash
npm test                               # Toàn bộ unit test và eval suite
npm run eval                           # Chỉ chạy bộ kiểm chứng hành vi trong eval/
npm run validate                       # Kiểm định 17 schema trên test/fixtures/ledger/
```

Nếu bạn thêm hoặc chỉnh sửa nội dung trong `agents/`, `skills/` hoặc `commands/`:

- Cập nhật bản sinh cho OpenCode bằng `tangerine harness add opencode` để thư mục `.opencode/` luôn đồng bộ với nguồn gốc.
- Cập nhật plugin Antigravity bằng `tangerine harness add antigravity` (hoặc `--scope local`) và kiểm định bằng `agy plugin validate <đường-dẫn-plugin> --strict`.
- Nếu thay đổi ảnh hưởng tới hợp đồng hành vi của agent hoặc CLI, cập nhật hoặc bổ sung test tương ứng trong `eval/` hoặc `test/`.

## 4. Quy chuẩn commit và Git hook

Mọi commit trong repo phải tuân thủ [quy ước commit message](../../../.vanguard/rules/git-commit-message.md), được kiểm tra tự động bởi `.githooks/commit-msg` và `scripts/commitlint.py`:

- **Một loại thay đổi mỗi commit:** Không trộn file văn bản (`*.md` và `.vanguard/vanguard.lock`) với file mã nguồn/cấu hình trong cùng một commit. Hãy tạo commit văn bản trước, commit mã nguồn sau.
- **Tối đa một file thiết kế mỗi commit:** Không sửa quá một file trong `.vanguard/docs/` trong cùng một commit.
- **Định dạng tiêu đề tiếng Anh:** `<type>(<scope>)?: <subject>` với chữ thường ở đầu `<subject>`, không có dấu chấm ở cuối câu và tối đa 72 ký tự.
  - `type` hợp lệ: `spec`, `feat`, `fix`, `test`, `refactor`, `perf`, `build`, `ci`, `docs`, `style`, `chore`, `revert`.
  - `scope` hợp lệ: `claude`, `codex`, `opencode`, `gemini`, `agent`, `skill`, `command`, `playbook`, `rule`, `spec`, `ledger`, `catalog`, `cost`, `book`, `eval`, `cli`, `test`, `infra`, `docs`, `readme`, `engine` (bỏ trống scope nếu thay đổi đồng thời nhiều harness).
- **Phần thân (body) bắt buộc:** Các commit loại `spec`, `feat`, commit có khối `break:` (bắt buộc kèm `refs:`), hoặc commit chạm từ **3 file trở lên** bắt buộc phải có nội dung mô tả chi tiết bên dưới tiêu đề.

Kiểm tra nhanh toàn bộ commit chuẩn bị đẩy:

```bash
python scripts/commitlint.py origin/main HEAD
```

## 5. Vòng đời tài liệu Vanguard và phát hành phiên bản

- **Quản lý độ tươi tài liệu:** File [vanguard.yaml](../../../.vanguard/vanguard.yaml) khai báo phạm vi theo dõi gồm `book/manuscript`, `playbooks` và `catalog/legal`. Quyền chạy `vanguard observe` để ghi nhận bằng chứng vào `vanguard.lock` thuộc hoàn toàn về con người; agent bị cấm chạy lệnh này hoặc chỉnh sửa trực tiếp `vanguard.lock`.
- **Phát hành phiên bản:** Khi toàn bộ workflow CI trên nhánh `main` đều đạt (`gitleaks`, `ledger validate`, `commit-lint`), người phụ trách phát hành tạo Git annotated tag (lightweight tag bị từ chối) để kích hoạt quy trình trong [docs/release.md](../../../docs/release.md):

  ```bash
  git tag -a v0.1.0 -m "v0.1.0 — mô tả phát hành"
  git push origin v0.1.0
  ```
