# tangerine-cut

**Kho năng lực sản xuất phim AI** — sách chuẩn hoá, sổ cái 17 bảng, danh mục giá có
trích đoạn nguyên văn, điều phối 9 giai đoạn, vòng tiến hoá tự cập nhật. Xương sống
quy trình và mô hình dữ liệu lấy từ Chương 8 của sách (pipeline 9 GĐ, sổ cái 14 bảng,
3 trạng thái tài sản); phần mở rộng ngoài sách đều ghi lý do.

> **Hợp đồng thiết kế** (sửa tài liệu trước, code sau): [`.vanguard/docs/design.md`](.vanguard/docs/design.md)

## Ba lớp dữ liệu + một vòng cải tiến

```
book/       sách 24 chương đã lược thông tin khách (vanguard quản vòng đời)
ledger/     sổ cái — 14 bảng ch08 + 3 bổ sung (DecisionLog, AuditLog, Artifact), file YAML/JSONL
catalog/    giá model: lịch sử snapshots/ → view hiện tại views/ → index.db (gitignore)
knowledge/  tin/paper/giá mới → inbox → PROP → người duyệt → sách cập nhật
```

Nguyên tắc: **file là nguồn sự thật** (index.db chỉ là chỉ mục dựng lại được) ·
**append-only** (sai thì đính chính qua `supersedes`) · **media không vào git**
(`media://alias` + sha256) · **fail closed** (thiếu gitleaks/denylist → chặn) ·
**con người quyết, agent ghi sổ**.

## Cài đặt

```bash
git clone https://github.com/Stellarhold170NT/tangerine-cut
cd tangerine-cut
git config core.hooksPath .githooks     # hook fail-closed (gitleaks + validate)
npm install -g .                        # CLI `tc` (Node >= 20)
```

Chi tiết từng harness (opencode / codex / gemini / claude): [docs/install.md](docs/install.md)

## CLI `tc`

| Lệnh | Làm gì |
|---|---|
| `tc ledger validate` | sổ cái khớp 17 schema + ref + media path + view khớp lịch sử |
| `tc health` | bitmask tổng trạng thái (sổ cái hỏng=4, giá cũ>7d=16, …) |
| `tc price current` | bảng giá hiện hành — **view dẫn xuất, không sửa tay** |
| `tc cost guard <model> <qty>` | cổng ngân sách **trước** mọi đề nghị tốn tiền: `allow / needs_approval / deny / stale_price` |
| `tc index rebuild` | dựng lại index.db tất định từ file |
| `tc assets verify` | đối chiếu `media://` + sha256 với kho ngoài |

## Agent (4 harness — một nguồn `AGENTS.md`)

Vai trong `agents/tc-*.md`: **orchestrator** (chỉ điều phối — đọc sổ cái, định tuyến
9 GĐ, giữ cổng) + **đạo diễn / kỹ sư / biên tập** (3 vai chủ trì ch08) + **producer,
cost-advisor, risk-officer, kiểm tra** (hỗ trợ) + **hội đồng tài liệu** (8 ghế lens +
judge ẩn danh theo vanguard-scout) + **thư ký sổ cái** + **evolver**.

- **Codex / OpenCode:** đọc `AGENTS.md` ở root tự động.
- **Gemini:** `.gemini/settings.json` trỏ `contextFileName: AGENTS.md`.
- **Claude Code:** `.claude/agents/*.md` (subagent) + plugin marketplace `.claude-plugin/`.

## An toàn

- `.gitleaks.toml`: chặn secret **và IP** (mẫu theo [vanguard-spec](https://github.com/vanguard-lint/vanguard-spec/blob/main/.gitleaks.toml)) — pre-commit + CI.
- `classification.yaml` (denylist khách) là gitignore — **thiếu thì hook CHẶN và in mẫu**, không skip.
- Cấm: agent tự chi tiền (NG1), agent chạy `vanguard observe`, sửa `vanguard.lock`.

## Release

Quy trình theo [vanguard-spec](https://github.com/vanguard-lint/vanguard-spec): CI xanh
→ **tag annotated** (annotation chính là release notes; không annotation → từ chối phát
hành) → GitHub Release → npm publish. Xem [docs/release.md](docs/release.md).

## Trạng thái (M0)

- ✅ Khung repo: cấu trúc, 17 schema + fixtures, CLI, hook, gitleaks, CI, release
- ⏳ M1 Sách chuẩn hoá (theo §8.2 — làm SAU khung repo) · M2 sổ cái đầy đủ · M3 điều phối · M4 chi phí · M5 tiến hoá · M6 phân phối · M7 vận hành một tập thật
- Eval (attest): `eval/` — kịch bản kiểm hành vi agent, chạy lại khi đổi skill
