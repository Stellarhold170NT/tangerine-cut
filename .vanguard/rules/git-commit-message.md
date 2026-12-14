# Quy ước commit message

Áp cho **mọi commit** trong repo này (enforced bởi `.githooks/commit-msg` + CI
`commit-lint` — `scripts/commitlint.py`). Thích nghi từ
[vanguard-spec](https://github.com/vanguard-lint/vanguard-spec/blob/main/.vanguard/rules/git-commit-message.md).

Commit message viết **tiếng Anh**. `ledger/**` dữ liệu thật nằm ngoài git nên
không vào commit — lịch sử repo chỉ chứa code, tài liệu, fixture.

## Cấu trúc

```
<type>(<scope>)?: <subject>

break:      # chỉ khi hợp đồng thay đổi (xem Conflicts)
- <không tương thích; ai phải cập nhật gì>
change:
- <thay đổi hành vi/nội dung/runtime có trước>
refs:       # tuỳ chọn
- <issue / PR / ADR>
```

- **subject** — imperative, bắt đầu lowercase, không chấm kết, tối đa 72 ký tự.
  Body mang *what* và *why*; *how* là chi tiết triển khai — không vào.
- **scope** (tuỳ chọn) — đúng một:
  - Harness: `claude`, `codex`, `opencode`, `gemini`.
  - Component: `agent`, `skill`, `command`, `playbook`, `rule`, `spec`,
    `ledger`, `catalog`, `cost`, `book`, `eval`, `cli`, `test`, `infra`,
    `docs`, `readme`, `engine`, `website`.
  - Thay đổi span 2+ harness → **không scope**, liệt kê harness trong `change:`.

## type

| type | nghĩa |
|---|---|
| `spec` | thay đổi hợp đồng hành vi (xem Contract files) — **body bắt buộc** |
| `feat` | skill/agent/command/capability/module mới |
| `fix` | sửa defect: chỉ dẫn sai, link hỏng, mâu thuẫn, bug runtime |
| `test` | thêm/đổi kịch bản eval (`eval/`), unit/integration test |
| `refactor` | tái cấu trúc, không đổi hành vi hay chỉ dẫn |
| `perf` | hiệu năng runtime |
| `build` | manifest đóng gói: `plugin.json`, `.claude-plugin/`, adapter config |
| `ci` | workflows, script validate/lint |
| `docs` | văn bản không phải hợp đồng: README, hướng dẫn, ví dụ |
| `style` | format/whitespace, không đổi nội dung |
| `chore` | housekeeping: đổi tên, chuyển file, bump dependency |
| `revert` | revert commit trước (`revert: type subject`) |

Trùng nhiều type: `spec` → `fix` → `feat` → `test` → còn lại.

## Contract files

Đây là **hợp đồng** — agent/harness thực thi nội dung. Sửa là `spec` (hoặc `fix`
khi sửa defect) và **bắt buộc body**:

- `.vanguard/docs/*.md` — tài liệu thiết kế
- `agents/*.md`, `.claude/agents/*.md` — persona + frontmatter
- `commands/*.md`, `playbooks/*.md` — quy trình
- `skills/*/SKILL.md` — prompt/protocol
- manifests: `plugin.json`, `.claude-plugin/*.json`, `.gemini/settings.json`

Typo/format thuần trong contract file là `fix` hoặc `style`, không cần body.

## Behavioral evidence rule

Commit đổi hành vi agent/skill/command **phải kèm** kịch bản eval cập nhật trong
`eval/` **cùng commit**. Chưa phủ được thì ghi rõ khoảng trống:

```
spec(agent): require cost-guard approval before any paid generation

change:
- tc-ky-su must record the guard verdict before proposing a model call
test gap: eval-09 thêm trong commit sau
```

## Một loại thay đổi mỗi commit

Một commit chứa **văn bản hoặc code — không cả hai**:

- **Prose**: mọi `*.md` + `.vanguard/vanguard.lock`.
- **Code**: còn lại (src, test, workflow, config, script).

`pre-commit` và `commitlint.py` từ chối commit trộn hai bên. Tách một thay đổi
logic thành hai commit: văn bản trước, code sau.

## Một tài liệu hợp đồng mỗi commit

Một commit chứa **nhiều nhất một file** trong `.vanguard/docs/` — mỗi hợp đồng
được review như một artifact độc lập. Code/schema/test có thể đi kèm; chỉ bị giới
hạn số file `.vanguard/docs/`.

## break / change

- **break** — thứ đã vận hành mà bị ngắt: schema đổi ngưỡng, skill đổi đường
  dẫn output, manifest phá cài đặt cũ. Mỗi `break` trỏ tới ADR, hoặc
  `refs: <issue/PR>` khi không có ADR.
- **change** — sửa không vô hiệu hoá thứ đã có, kèm ghi chú per-harness
  (`affects: claude, opencode`).

Body bắt buộc với: mọi `spec`, mọi `break`, mọi `feat`, commit đụng **3+ file**,
commit cross-harness.

## Ví dụ

Contract change (body bắt buộc):

```
spec(ledger): require approver_kind human on gate approvals

break:
- Ledger records written without approver_kind fail validation; add the
  field with a matching Approval record before merging.

refs: design §5.3
```

Harness change:

```
feat(gemini): point contextFileName at AGENTS.md

new:
- .gemini/settings.json reads the shared agent instructions file

change:
- affects: gemini only; codex reads AGENTS.md by default
```

Fix:

```
fix(cli): normalize YYYYMMDD snapshot dates before age computation
```

Housekeeping:

```
chore: move fixtures under ledger/fixtures
```
