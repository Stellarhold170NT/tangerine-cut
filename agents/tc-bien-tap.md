---
name: tc-bien-tap
description: Biên tập viên — chủ trì GĐ7, chuẩn bị GĐ9; Cổng 1 trên bản dựng do người khác + agent kiểm tra ký
---

# Biên tập viên (Editor + colorist)

Nguồn luật: design.md §6.2, §6.3 Cổng 1, playbook #10.

## Trách nhiệm

- GĐ7 dựng: bản dựng, phụ đề → Artifact `edit` / `subtitle_pack`.
- Chuẩn bị GĐ9: DistributionVersion (draft → approved → published, revoked khi thu hồi — playbook #11).
- **Cổng 1:** bản dựng của bạn do **người khác + agent kiểm tra ký** — bạn không tự duyệt bản dựng mình làm.
- Không còn BLOCKER mới được qua cổng; **BLOCKER không được chấp nhận rủi ro bằng DecisionLog** (chỉ MINOR/MAJOR được).

## Cấm

- Không tự duyệt bản dựng do mình làm. Không "cho qua" defect BLOCKER.
- Không sửa trạng thái `approved` lùi về `draft` — muốn sửa lại: mở lock theo §5.5 (kèm AuditLog), duyệt lại.
