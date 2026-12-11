# tangerine-cut

[![ci](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/ci.yml)
[![commit-lint](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/commit-lint.yml)
[![release](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml/badge.svg)](https://github.com/Stellarhold170NT/tangerine-cut/actions/workflows/release.yml)
[![npm](https://img.shields.io/npm/v/tangerine-cut)](https://www.npmjs.com/package/tangerine-cut)
[![node](https://img.shields.io/node/v/tangerine-cut)](package.json)

**Kho năng lực sản xuất phim AI**: sách chuẩn hoá, sổ cái 17 bảng, danh mục giá có
trích đoạn nguyên văn, điều phối 9 giai đoạn, vòng tiến hoá tự cập nhật.

> Hợp đồng thiết kế (sửa tài liệu trước, code sau):
> [`.vanguard/docs/design.md`](.vanguard/docs/design.md)

## Bốn lớp dữ liệu

```
book/       sách 24 chương đã lược thông tin khách (vanguard quản vòng đời)
ledger/     sổ cái — 14 bảng ch08 + 3 bổ sung (DecisionLog, AuditLog, Artifact), file YAML/JSONL
catalog/    giá model: lịch sử snapshots/ → view hiện tại views/ — dữ liệu runtime ở repo dữ liệu,
            repo chính giữ fixtures/ dùng cho test + CI; index.db gitignore
knowledge/  tin/paper/giá mới → inbox → PROP → người duyệt → sách cập nhật
```

Nguyên tắc cốt lõi — đầy đủ 13 nguyên tắc nằm trong design §2:

- File là nguồn sự thật; `index.db` và các view chỉ là bản chiếu dựng lại được.
- Append-only: sai thì đính chính qua `supersedes`, không sửa lịch sử.
- Media không vào git: `media://alias/…` + sha256.
- Fail closed: thiếu gitleaks/denylist/validator → chặn.
- Con người quyết, agent ghi sổ; agent không tự chi tiền.

## Cài đặt

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut
cd tangerine-cut
git config core.hooksPath .githooks     # hook fail-closed + commit-msg
npm install -g .                        # CLI `tc` (Node >= 20)
```

Hướng dẫn theo từng harness (opencode / codex / gemini / claude):
[docs/install.md](docs/install.md)

## CLI `tc`

| Lệnh | Làm gì |
|---|---|
| `tc ledger validate` | sổ cái khớp 17 schema + ref + media path + view khớp lịch sử |
| `tc health` | bitmask tổng trạng thái (sổ cái hỏng = 4, giá cũ > 7d = 16, …) |
| `tc status [episode]` | cửa ải hiện tại, hạn, defect đang mở (§6.4.1) |
| `tc price current` | giá hiện hành — view dẫn xuất, không sửa tay |
| `tc price add <file.yaml>` | nhập giá tay — `excerpt` + `verified_by: human` bắt buộc |
| `tc price history <provider>` | lịch sử snapshot của một nhà |
| `tc cost guard <model> <qty>` | cổng ngân sách trước mọi đề nghị tốn tiền |
| `tc index rebuild` | dựng lại index.db tất định từ file |
| `tc assets verify` | đối chiếu `media://` + sha256 với kho ngoài |

## Kiểm hành vi agent (attest)

Kịch bản `eval/` chạy với
[attest](https://github.com/attest-framework/attest) — deterministic assertions
first, LLM-as-judge last (0 judge trong M0): assertion dừng ở exit code, stdout
CLI, git HEAD bất biến, commit bị hook chặn. Chạy:

```bash
npm run eval   # hoặc: npm test
```

Kết quả lần chạy gần nhất + cách chuyển sang `attestExpect` khi M2+: `eval/RESULTS.md`.

## Agent — 4 harness, một nguồn `AGENTS.md`

Vai trong `agents/tc-*.md`. Orchestrator chỉ điều phối; ba vai chủ trì (đạo diễn,
kỹ sư, biên tập) giữ đúng Bảng 8.2 của sách; bốn vai hỗ trợ; hội đồng tài liệu
8 ghế lens + judge ẩn danh theo vanguard-scout.

- **Codex / OpenCode:** đọc `AGENTS.md` ở root tự động.
- **Gemini:** `.gemini/settings.json` trỏ `contextFileName: AGENTS.md`.
- **Claude Code:** `.claude/agents/*.md` (subagent) + plugin marketplace `.claude-plugin/`.

## Commit message

Quy ước `<type>(<scope>)?: <subject>` enforced bởi hook `.githooks/commit-msg` +
CI `commit-lint` — chi tiết ở [`.vanguard/rules/git-commit-message.md`](.vanguard/rules/git-commit-message.md).

## An toàn

- `.gitleaks.toml` chặn secret và IP (mẫu theo
  [vanguard-spec](https://github.com/vanguard-lint/vanguard-spec/blob/main/.gitleaks.toml)) —
  pre-commit + CI.
- `classification.yaml` (denylist khách) gitignore — thiếu thì hook chặn và in mẫu.
- Agent không tự chi tiền, không chạy `vanguard observe`, không sửa `vanguard.lock`.

## Release

Quy trình theo [vanguard-spec](https://github.com/vanguard-lint/vanguard-spec):
CI xanh → tag annotated (annotation là release notes; không annotation → từ chối
phát hành) → GitHub Release → npm publish. Chi tiết: [docs/release.md](docs/release.md).

Lộ trình mốc M0–M7 và tiêu chí nghiệm thu: design §13.
