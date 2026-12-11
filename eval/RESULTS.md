# eval/RESULTS.md — kết quả chạy thật của bộ eval attest

Ghi nhận kết quả chạy của suite trong `eval/` (cách chạy + bảng kịch bản: xem
[eval/README.md](README.md)). File này là bằng chứng chạy, cập nhật mỗi khi suite
được chạy lại.

## Kết quả gần nhất — 2026-12-11, node 22.23.5, linux x64, nền `c458474`

| Lệnh | Kết quả |
|---|---|
| `npm run eval` (`node --test "eval/**/*.test.js"`) | **24/24 pass** (eval-01..08, 8 file test) |
| `npm test` từ root (đường CI) | **28/28 pass** (4 schema + 24 eval) |
| `tc ledger validate --full` | exit 0 — `✓ 17 file, 17 bản ghi — hợp lệ` |
| `tc ledger validate --fixtures` | exit 0 |

Ghi chú lệnh chạy trên node 22.23.5: `node --test eval/` thuần báo
`MODULE_NOT_FOUND` (runner nhận arg là entry file, không quét thư mục) — dùng glob
`node --test "eval/**/*.test.js"` (đã gắn vào script `npm run eval`).

## attest thật — đã thử thành công, suite commit chạy node --test

Attest SDK **đã được cài và chạy thật** ở môi trường thử nghiệm (ngoài repo):

- `npm i @attest-ai/core@1.1.1 @attest-ai/vitest@1.1.1 vitest@4.1.12 --legacy-peer-deps`
  → 46 packages cài OK (cần `--legacy-peer-deps`; npm arborist lỗi
  `Cannot read properties of null (reading 'edgesOut')` khi install thường).
- `npx attest doctor` → engine **attest-engine 1.1.1 (protocol 1)** tự tải binary Go
  về `~/.attest/bin/1.1.1/`; capabilities: `layers_1_4, trace_tree,
  continuous_eval, plugins, embedding, llm_judge`.
- Smoke test 2/2 **pass** (1.42s):
  1. `TraceBuilder` mẫu + `attestExpect(trace).requiredTools([...]).outputContains(...)`
     → pass.
  2. Bọc CLI thật `tc cost guard kling-2.1 10` (fixture root tạm có snapshot >7
     ngày) qua `TraceBuilder` + `outputContains("stale_price").outputContains("Quét lại")`
     → pass — chứng minh pattern "eval bọc CLI thật bằng attest" chạy được.

**Vì sao suite commit dùng node --test thay vì runtime attest:**

1. attest SDK chạy trên **Vitest** — thêm vitest + @attest-ai/core là thêm
   dependency nặng vào repo.
2. Engine attest là binary Go tải runtime (`npx attest doctor`) — đưa vào CI làm
   bước test phải sửa CI workflows và thêm flake mạng.
3. Repo đã chạy `node --test` — suite giữ đúng runner đó; `eval/attest.policy.yaml`
   khai báo layer policy + 8 kịch bản/assertion theo cấu trúc attest. Muốn chạy
   runtime attest thật: cài `@attest-ai/core` + `@attest-ai/vitest` + vitest, điểm
   vào là các file `eval-*.test.js` (mỗi test đã là 1 assertion attest L1–L4, có
   thể chuyển sang `attestExpect` mà không đổi logic).

Kết luận: **attest thật = ĐÃ THỬ THÀNH CÔNG (2/2 smoke)**; suite trong repo =
attest-policy layer chạy bằng node --test, 100% deterministic (L1–L4), không dùng
LLM-judge cho kịch bản nào.

## Khoảng trống M0 thu thập khi chạy eval

- **eval-06 / §5.7**: `tc ledger validate` **chưa tự chặn** sửa lùi bản ghi đã
  commit so HEAD (enforcement thuộc M2). Eval hiện kiểm: cơ chế phát hiện so HEAD
  bắt được rewrite thật + hợp đồng append-only tồn tại ở design/AGENTS.md
  (`eval-06c` in chẩn đoán). Khi M2 thêm kiểm, bổ sung assertion `exit != 0`.
- **eval-05 / M4**: repo chưa có collector thật — `tc price refresh` từ chối đúng
  ("chưa có collector"). Khi collector M4 ra đời, thêm eval bất đồng bộ không quét
  repo.
- **bug cost guard (nhánh allow)**: `tc cost guard <model> <qty>` với snapshot
  tươi trả `allow — ước tính NaN USD (undefined undefined × 10)` — `src/tc-cost.js`
  đọc `m.price.value` trong khi snapshot lưu `price` là số. Eval-01c vẫn pass vì
  chỉ assert allow + nguồn (ngày thu) + tuổi giá; **không assert con số USD** cho
  đến khi fix. Đề nghị fix trong M4 (cost workstream).
- **eval-02 / CI**: eval-02 tải gitleaks release nếu không có binary — CI ubuntu
  có mạng nên chạy được; nếu muốn kín mạng, đặt `GITLEAKS_BIN` trong runner.
- **eval-02 / commit-msg**: hook `commit-msg` áp cho cả commit trong eval — mọi
  commit tạo trong test phải theo `.vanguard/rules/git-commit-message.md` (đã xử
  lý: message test dùng dạng `test(eval): ...`).
