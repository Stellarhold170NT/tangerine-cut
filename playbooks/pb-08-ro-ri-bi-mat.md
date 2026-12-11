---
playbook: 08
title: "Rò rỉ bí mật / khoá API"
review_after: 90d
---

# PB-08 — Rò rỉ bí mật / khoá API

## Dấu hiệu phát hiện
gitleaks chặn commit; hoặc phát hiện khoá đã vào lịch sử git.

## Hành động
1. **Thu hồi khoá ngay** trên nền tảng — trước mọi việc khác.
2. Xoay khoá mới vào môi trường (không ghi vào repo).
3. Lịch sử git đã lộ → xử lý như đã công khai: thu hồi là biện pháp chính, rewrite
   lịch sử chỉ là phụ.

## Phương án dự phòng
Không tự thu hồi được → nhờ chủ tài khoản (người) làm ngay.

## Khi nào leo thang lên người
Luôn là người quyết: khoá là tiền — agent không xoay khoá hộ.

## Ghi sổ cái
AuditLog (phát hiện + thu hồi); không ghi giá trị khoá vào bất kỳ bản ghi nào.

## Bài học cập nhật
Cách khoá lọt (dán nhầm file? env thiếu?) → siết rule gitleaks/denylist tương ứng.
