# Quy trình release (học theo vanguard-spec)

Nguồn mẫu: `vanguard-lint/vanguard-spec` `.github/workflows/release.yml` + `.gitleaks.toml`.

## Trình tự bắt buộc

1. **CI xanh trên `main`** (gitleaks toàn lịch sử + `tangerine ledger validate` + view khớp
   lịch sử + test + vanguard check). CI đỏ → không release.
2. **Tag annotated** — annotation chính là **release notes**:

   ```bash
   git tag -a v0.1.0 -m "v0.1.0 — 24 chương sách, 17 schema, CLI tangerine, hook fail-closed"
   git push origin v0.1.0
   ```

3. Workflow `release.yml` chạy: đọc annotation qua GitHub API → **không có annotation
   hoặc tag lightweight → từ chối phát hành (không fallback)** → `npm test` + `npm pack
   --dry-run` → GitHub Release với body = annotation.
4. **npm publish** (job `npm`): cần `secrets.NPM_TOKEN`. Thiếu token → bỏ qua publish,
   GitHub Release vẫn phát hành (cảnh báo trong log). Sau publish: `npm i -g tangerine-cut`.

## Quy tắc

- Version = tag (không có bump riêng); không phát hành từ commit không được tag.
- Không phát hành khi gitleaks còn finding mở.
- Nhớ số hiệu version trong `.vanguard/docs/design.md` §14 chỉ ghi khi thay đổi thiết kế.
