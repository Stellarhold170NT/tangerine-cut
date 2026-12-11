---
chapter: ch13
title: "Chất lượng không đạt: thang giảm và reshoot"
source_chapters: [ch13]
anchors: [S13]
watches:
  paths:
    - "knowledge/feeds/qc/**"
review_after: 90d
---

# ch13 — Chất lượng không đạt: thang giảm và reshoot

> Sinh lại từ đầu là biện pháp **đắt nhất** — luôn là bước cuối của thang, không
> phải bước đầu.

## 13.1 Thang giảm (theo thứ tự giá tiền tăng dần)

1. **Restyle** — trôi nhẹ, giữ khung: rẻ nhất.
2. **Đổi ảnh mốc** — nhất quán hỏng từ gốc ảnh.
3. **Đổi prompt** — nội dung sai, khung còn đúng.
4. **Đơn giản hoá cảnh** — cảnh đòi quá khả năng model hiện tại.
5. **Quay về GĐ2 viết lại cảnh** — gần như luôn là đích đến khi phải sinh lại.

## 13.2 Trần take

Chuẩn 4–6 take (contact sheet); trần mặc định **6 take**; hero scene tối đa **10**
nhưng phải có DecisionLog. Guard chặn take thứ 7 khi thiếu DecisionLog.

Hero dừng sau **3 vòng thử** không đạt → đổi phương án, không đốt tiếp tín dụng:
"đắt" không phải là take thứ 7 — "đắt" là 10 take không có quyết định dừng.

## 13.3 Ghi sổ

Mọi lần sinh — kể cả take hỏng — vào GenerationRun với verdict `keep/maybe/reject`
+ reason. Take hỏng là nguyên liệu bắt buộc để tính yield và giá mỗi phút dùng được.
