# Contributing to tangerine-cut

Cảm ơn bạn quan tâm đóng góp! Repo này là kho năng lực sản xuất phim AI:
sách chuẩn hoá + sổ cái (ledger) + danh mục giá + điều phối 9 giai đoạn.
Trước khi mở PR, đọc [AGENTS.md](AGENTS.md) — file chỉ dẫn agent duy nhất ở
root — và [`.vanguard/rules/git-commit-message.md`](.vanguard/rules/git-commit-message.md).

## Thiết lập môi trường

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut.git
cd tangerine-cut
git config core.hooksPath .githooks   # bắt buộc — bật hook fail-closed
npm install -g .                      # cài CLI `tangerine`
npm ci                                # dependencies cho test/CI
tangerine init                        # workspace dữ liệu cục bộ (chạy 1 lần)
```

Hook pre-commit chạy: gitleaks + denylist khách cục bộ (`classification.yaml`)
+ `tangerine ledger validate` + chặn media/≥2MB. **Thiếu hook = commit không
được chấp nhận** — nhiều commit "ẩu" trong lịch sử đều do quên bước này.

## Quy tắc commit

Commit message viết **tiếng Anh**, format `<type>(<scope>)?: <subject>`:

- `subject` — imperative, lowercase, không chấm kết, ≤72 ký tự.
- `scope` nằm trong danh mục cho phép: `agent, skill, command, playbook, rule,
  spec, ledger, catalog, cost, book, eval, cli, test, infra, docs, readme,
  engine, website` + harness (`claude, codex, opencode, gemini`).
- Body bắt buộc với: mọi `spec`, mọi `feat`, commit đụng 3+ file.
- **Một loại thay đổi mỗi commit** — văn bản (`*.md`) và code không trộn chung.

Kiểm tra trước khi push:

```bash
python scripts/commitlint.py origin/main HEAD
```

## Quy tắc sổ cái (bất biến)

1. **File là nguồn sự thật** — `db.sqlite` chỉ là mirror. Mọi ghi/sửa vào
   `ledger/` và `catalog/` phải đi qua CLI `tangerine`, không sửa tay.
2. **Append-only** — sai thì thêm bản đính chính (`supersedes`), không sửa
   lịch sử.
3. **Giá có nguồn** — snapshot giá kèm ngày + URL + trích đoạn nguyên văn.
4. **Không tự chi tiền** — cấm gọi API sinh video/ảnh; đề nghị tốn tiền phải
   qua `tangerine cost guard`.
5. **Bí mật không vào git** — khoá, token, IP, thông tin khách.

## Thay đổi hành vi agent/skill/command

Commit đổi hành vi **phải kèm kịch bản eval** cập nhật trong `eval/` cùng
commit. Chưa phủ hết thì ghi rõ khoảng trống (`test gap:`) trong body.

## Cổng duyệt

Cổng 2 (creative) và Cổng 3 (pháp lý/quyền) bắt buộc `approver_kind: human`.
Agent cấm chạy `vanguard observe` và cấm sửa `vanguard.lock`. PR nào tự ý
nới cổng duyệt hoặc hạ fail-closed thành skip sẽ bị đóng.

## Gửi PR

1. Branch từ `main`, 1 thay đổi logic mỗi PR.
2. Chạy local: `python scripts/commitlint.py origin/main HEAD`,
   `tangerine ledger validate --fixtures`, `npm test` (nếu đổi `src/`).
3. CI bắt buộc xanh: `gitleaks`, `ledger`, `vanguard`, `commit-lint`.
4. Mô tả PR ghi rõ *what* + *why*; *how* nằm trong diff.

Câu hỏi → [Issues](https://github.com/Stellarhold170NT/tangerine-cut/issues).
Lỗ hổng bảo mật → xem [SECURITY.md](SECURITY.md), **không** mở public issue.
