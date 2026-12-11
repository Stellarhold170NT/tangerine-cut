---
chapter: ch15
title: "QC 60 điểm và ba cổng duyệt"
source_chapters: [ch15]
anchors: [S15]
watches:
  paths:
    - "knowledge/feeds/qc/**"
review_after: 90d
---

# ch15 — QC 60 điểm và ba cổng duyệt

> Checklist 60 điểm chia **17 BLOCKER + 31 MAJOR + 12 MINOR**. Điểm số không quan
> trọng bằng việc chia rõ: mục nào máy tự kiểm được, mục nào bắt buộc mắt người.

## 15.1 Phân công người / agent

Agent kiểm tra độc lập (ngữ cảnh sạch, quyền chỉ đọc) chỉ xem được **khung ảnh trích
(frame)** từ kho media — kiểm được: trôi mặt, nhất quán trang phục, artefact, sai
tiếp nối không gian, sai phụ đề trong frame.

Mọi mục thị giác **động** là của người: chuyển động máy quay, lip-sync, nhịp cắt,
cảm xúc diễn. Checklist chia rõ hai cột — không trộn.

## 15.2 Ba cổng ký riêng — GĐ8

| Cổng | Nội dung | Ai ký |
|---|---|---|
| Cổng 1 — kỹ thuật | lỗi kỹ thuật, artefact, audio, phụ đề | Biên tập viên **không tự duyệt bản dựng của mình** — người khác + agent kiểm tra |
| Cổng 2 — kinh doanh–thẩm mỹ | chất lượng nội dung, brand, ngôn từ | Đạo diễn |
| Cổng 3 — quyền | LicenseRecord, nhãn AI, quảng cáo | Đạo diễn — **bắt buộc người thật**, ký trên bản ghi |

## 15.3 Quy tắc BLOCKER

BLOCKER không được chấp nhận rủi ro bằng DecisionLog — chỉ MINOR/MAJOR được. Có
BLOCKER còn mở → không ra khỏi GĐ8, không phân phối. Defect chạy 4 trạng thái:
`open` → `in-review` → `resolved` / `wontfix` (bắt buộc ghi lý do).

## 15.4 Feedback đúng cách

Feedback mô tả **vấn đề**, không mô tả cách sửa — cách sửa là việc của người gánh
defect. Bản ghi Defect đủ: mô tả, mức, vị trí (shot_id + timecode), người gánh.
