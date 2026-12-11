---
playbook: 09
title: "Người để lại giữa dự án"
review_after: 90d
---

# PB-09 — Người để lại giữa dự án

## Dấu hiệu phát hiện
AuditLog giao việc không có trạng thái kết thúc quá hạn; người phụ trách không phản hồi.

## Hành động
1. Liệt kê mọi việc `BLOCKED/NEEDS_CONTEXT` + tài sản đang `locked` của người cũ.
2. Mở lock tài sản theo quy tắc duy nhất (chủ sở hữu mới + đạo diễn chấp thuận + lý do).
3. Giao lại theo hợp đồng chuẩn 6 trường.

## Phương án dự phòng
Không ai nhận → producer re-plan: cắt phạm vi hoặc kéo mốc (PB trễ hạn của ch03).

## Khi nào leo thang lên người
Mở lock + đổi người phụ trách Project → đạo diễn quyết.

## Ghi sổ cái
AuditLog (mở lock, đổi gánh); Approval mới theo thẩm quyền.

## Bài học cập nhật
Việc nào hay treo khi đổi người → tách nhỏ hơn trong hợp đồng giao việc.
