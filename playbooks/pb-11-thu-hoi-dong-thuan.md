---
playbook: 11
title: "Thu hồi đồng thuận giọng / gỡ sau phát hành"
review_after: 90d
---

# PB-11 — Thu hồi đồng thuận giọng / yêu cầu gỡ sau phát hành

## Dấu hiệu phát hiện
Người cho giọng thu hồi đồng thuận; hoặc bên thứ ba yêu cầu gỡ nội dung đã phát hành.

## Hành động
1. Tạo DistributionVersion mới với trạng thái `revoked` — lịch sử không sửa.
2. Gỡ nội dung từng kênh theo đúng thủ tục kênh đó.
3. Ghi LicenseRecord đính chính (`supersedes`) — bằng chứng thu hồi gắn vào bản ghi mới.

## Phương án dự phòng
Thay giọng bằng bản ghi đồng thuận mới hợp lệ → phát hành lại như phiên bản mới,
không "sửa" phiên bản cũ.

## Khi nào leo thang lên người
Pháp lý — luôn người quyết và người ký; agent chỉ ghi và hỗ trợ thủ tục.

## Ghi sổ cái
DistributionVersion (revoked) + LicenseRecord đính chính + AuditLog.

## Bài học cập nhật
Trường hợp nào vào được Cổng 3 lọt → siết checklist đầu vào LicenseRecord.
