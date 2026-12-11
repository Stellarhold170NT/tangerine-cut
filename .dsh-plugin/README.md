# tangerine-cut-dsh — plugin DeepSeek Harness (DSH)

Kênh 3 (design §11): bundle Cordis đưa kho năng lực tangerine-cut vào
DeepSeek Harness qua registry `ctx.skills` — cùng cơ chế với
`@deepseek-ai/dsh-skill-badge` của DSH chính chủ.

## Nội dung nạp vào DSH (18 skill)

| Nhóm | Tên skill | Nguồn |
|---|---|---|
| Skill nguyên bản | `tangerine-cut`, `viet-prompt` | `skills/*/SKILL.md` |
| Slash-command | `tc-start`, `tc-episode`, `tc-shot`, `tc-review`, `tc-attest` | `commands/tc-*.md` |
| Vai chuyên môn | `wutang`, `tc-dao-dien`, `tc-ky-su`, `tc-bien-tap`, `tc-kiem-tra`, `tc-ban-ghi`, `tc-cost-advisor`, `tc-risk-officer`, `tc-producer`, `tc-evolver`, `tc-hoi-dong` | `agents/*.md` |

Plugin quét thư mục `skills/`, `commands/`, `agents/` lúc mount — repo thêm
asset mới là DSH nạp theo, không cần sửa plugin.

Rank `600` (bundled) — thấp hơn skill cài project (`.dsh/skills/`, rank 100) và
user (`~/.dsh/skills/`, rank 400), nên bản cài qua
`tangerine harness add dsh` luôn thắng khi trùng tên.

## Cài vào một profile DSH

Cách 1 — qua CLI `dsh` (forward pnpm, tạo dependency `link:` tới repo clone sẵn):

```bash
dsh plugin --profile <tên-profile> add /đường/dẫn/tới/tangerine-cut/.dsh-plugin
```

Cách 2 — thủ công (khớp cấu trúc profile như `@local/*`):

1. Thêm dependency vào `package.json` của profile
   (`$DSH_HOME/profiles/<tên>/package.json`):

   ```json
   "tangerine-cut-dsh": "link:/đường/dẫn/tới/tangerine-cut/.dsh-plugin"
   ```

2. Chạy `pnpm install` trong thư mục profile.
3. Thêm bundle + patch entry:

   - `package.json` → `dsh.profile.bundles`: `"tangerine-cut-dsh"`
   - `cordis.patch.yml` của profile:

     ```yaml
     - id: tangerine-cut
       name: 'tangerine-cut-dsh'
     ```

4. Khởi động lại profile — `/tc-start`, `/viet-prompt`, `/wutang`… xuất hiện
   trong danh sách lệnh/skill của DSH.

## Kiểm tra nhanh (không cần DSH)

```bash
node --test test/dsh-plugin.test.js
```

Test import `index.js`, fake `ctx.skills.registerProvider`, kiểm tra đủ skill
candidate hiện có (≥18, tập EXPECTED bắt buộc), grammar tên skill và nội dung
body sau khi bỏ frontmatter.
