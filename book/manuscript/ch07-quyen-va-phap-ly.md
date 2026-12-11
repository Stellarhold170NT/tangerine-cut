---
chapter: ch07
title: "Quyền, tài liệu và pháp lý"
source_chapters: [ch07]
anchors: [S7]
watches:
  paths:
    - "catalog/legal/**"
    - "knowledge/feeds/phap-ly/**"
review_after: 60d
---

# ch07 — Quyền, tài liệu và pháp lý

> Quyền không phải bước chốt cuối — là **thuộc tính của từng đầu vào**, ghi từ GĐ1
> và kiểm bằng bằng chứng, không kiểm bằng cảm tính.

## 7.1 Nhánh quyền A/B/C

Mỗi đầu vào phân theo một nhánh quyền tổng:

| Nhánh | Nghĩa | Hệ quả |
|---|---|---|
| A | Sản phẩm thương mại công khai, có gắn nhãn AI | Điều khoản nghiêm nhất; kiểm nhãn AI đầy đủ |
| B | Phát hành nội bộ / thử nghiệm / chưa thương mại | Thu gọn nhưng vẫn ghi LicenseRecord |
| C | Sử dụng cá nhân, không phát hành | Nhẹ nhất; vẫn truy vết được nguồn |

Nhánh của từng đầu vào ghi vào LicenseRecord từ GĐ1 — phát hiện đổi nhánh sau khi
sản phẩm đã ra ngoài là sự cố, không phải thủ tục hành chính.

## 7.2 LicenseRecord — cặp bằng chứng với Approval

LicenseRecord ghi: nhánh quyền từng đầu vào; giấy phép nhạc; sự đồng thuận của giọng
clone; điều khoản dịch vụ của nền tảng; `evidence_ref`. Cổng 3 ký **trên bản ghi** —
không có bản ghi là không ký.

## 7.3 Pháp lý hiện hành — không viết cứng số hiệu

Số hiệu và phiên bản văn bản pháp luật sống ở `catalog/legal/` (mỗi đầu vào kèm
trích đoạn nguyên văn + `verified_on`), nguồn pháp lý nằm trong `knowledge/watchlist.yaml`.
Tài liệu quy trình chỉ nói **phải kiểm gì**, không kể luật đang là phiên bản nào —
luật đổi thì catalog đổi, sách không phải viết lại.

## 7.4 Thu hồi sau phát hành

"Delete nothing" áp cho lịch sử dữ liệu, không cấm thu hồi sản phẩm: sự kiện yêu
cầu gỡ sau phát hành → tạo DistributionVersion mới với trạng thái `revoked`, làm
thủ tục gỡ từng kênh, ghi LicenseRecord đính chính (`supersedes`). Lịch sử không sửa —
trạng thái mới ghi đè hiệu lực.
