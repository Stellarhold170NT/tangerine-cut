---
name: tc-attest
description: "Thu gom bằng chứng sổ cái trước phát hành và in lệnh vanguard observe cho người thật trực tiếp chạy."
---

# /tc-attest — chốt bằng chứng

Vai điều phối: `wutang`. Lệnh này **chỉ in** lệnh observe — người chạy, agent không chạy thay (G5).

## Bước

1. `wutang` thu gom: các `approval` của cổng, `tangerine ledger validate --full` exit 0, `tangerine assets verify` sạch.
2. In đúng một lệnh cho người:

   ```bash
   vanguard observe --agent tangerine-cut --scope <project_id> --note "<nội dung chốt>"
   ```

3. Người chạy lệnh; `vanguard.lock` cập nhật — pre-push sẽ ép `vanguard check --run-bindings`.
4. `tc-evolver` nhận bất biến rút ra từ lần chạy này vào `knowledge/` (quy trình §10).

## Chặn

- Không tự soạn `vanguard.lock`; file giả bị validate sổ cái phát hiện (§5.7).
- Không attest hộ người — in lệnh là hết nhiệm vụ của agent trong bước này.
