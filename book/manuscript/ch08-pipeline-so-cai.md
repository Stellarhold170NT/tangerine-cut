---
chapter: ch08
title: "Pipeline 9 giai đoạn và sổ cái 14 bảng"
source_chapters: [ch08, ch19]
anchors: [S8]
watches:
  paths:
    - "knowledge/feeds/pipeline/**"
review_after: 180d
---

# ch08 — Pipeline 9 giai đoạn và sổ cái 14 bảng

> Xương sống của cả hệ thống. Tri thức lõi của chương: sản xuất phim AI chỉ làm
> nổi khi **quy trình 9 giai đoạn** đi với **sổ cái 14 bảng** — "tự động hoá chỉ
> khuếch đại trật tự hiện có": trật tự chưa có, automation chỉ nhân bản hỗn loạn.

## 8.1 Chín giai đoạn

```
GĐ1 Phân tích tập gốc → GĐ2 Kịch bản mới → GĐ3 Sinh ảnh + khóa nhất quán (3a sinh, 3b khóa)
→ GĐ4 Animatic & khóa nhịp → GĐ5 Giọng & thoại → GĐ6 Sinh shot → GĐ7 Dựng & hậu kỳ
→ GĐ8 QC ba cổng → GĐ9 Phát hành
```

| GĐ | Đầu ra bắt buộc (ghi sổ cái) | Chủ trì | Tiêu chí hoàn thành |
|---|---|---|---|
| GĐ1 | Beat sheet; bảng phân cảnh–shot; ghi chú "bẫy cảnh"; nhánh quyền vào LicenseRecord | Đạo diễn AI | Người thứ hai đọc chéo; nhánh quyền đã ghi |
| GĐ2 | Kịch bản đánh số cảnh; shot list cột chuẩn; khung continuity bible | Đạo diễn AI | Thoại khớp tốc độ nói; bẫy cảnh xử lý xong; kịch bản `locked` |
| GĐ3 | 3a: character sheet 3–4 góc + cận mặt; location plate; bảng màu–ánh sáng. 3b: ảnh mốc qua ngưỡng → `locked` → đạo diễn ký → `approved` | Kỹ sư | Ảnh mốc `approved` kèm ID + prompt gốc |
| GĐ4 | Animatic trên timeline; thời lượng chốt từng shot | Đạo diễn AI | Tổng 1–3 phút; hook 0–5s; cliffhanger đúng mốc |
| GĐ5 | File giọng gắn số shot; giọng chốt từng nhân vật | Kỹ sư | Mỗi câu thoại một bản ghi AudioTake |
| GĐ6 | Clip từng shot; generate log đầy đủ | Kỹ sư | Mỗi shot có take duyệt hoặc chuyển dự phòng reshoot |
| GĐ7 | Bản dựng hoàn chỉnh kèm phụ đề, nhạc | Biên tập viên | Nhịp khớp animatic; phụ đề vùng an toàn; picture lock |
| GĐ8 | Báo cáo QC; Defect; ba chữ ký | Cổng 1 / Cổng 2 / Cổng 3 ký riêng | Không còn lỗi BLOCKER; ba cổng đều ký |
| GĐ9 | DistributionVersion từng kênh; gói quảng cáo | Biên tập; Đạo diễn chốt | Đúng thông số kênh; nhãn AI đủ; bằng chứng quyền đủ |

Luật khóa nhau: đầu ra trống của giai đoạn trên → giai đoạn dưới không được khởi
động; không "vá chéo" trong lúc đang sinh.

## 8.2 Sổ cái 14 bảng

Chín bảng khung nội dung:

| Bảng | Trường tối thiểu | Ghi khi nào |
|---|---|---|
| Project | id; tên; dải thời lượng tập; nhánh quyền tổng; người phụ trách | mở phim |
| Episode | id; số tập; thời lượng; deadline; mốc paywall; trạng thái | chốt tập |
| Scene | id; địa điểm; thời gian; beat phục vụ | khóa kịch bản |
| Shot | id; cỡ cảnh; góc; chuyển động; character_refs; duration_locked; generation_runs[]; status | khởi tạo/cập nhật |
| Character | id; canonical_sheet_ref (ảnh anchor approved); prompt_version_ref; voice_preset; license_record_id; mô tả 50–80 từ | duyệt casting |
| PromptVersion | id; nội dung nguyên văn; người viết; lý do đổi | mỗi lần sửa prompt |
| GenerationRun | id; model+phiên bản; seed; tham số; path+sha256; chi phí; verdict keep/maybe/reject | **mỗi lần sinh, kể cả hỏng** |
| Review | id; người duyệt; đối tượng; kết quả; nhận xét | mỗi lần duyệt |
| Defect | id; mô tả; mức BLOCKER/MAJOR/MINOR; vị trí; người gánh; trạng thái | ai phát hiện cũng ghi được |

Năm bảng khung đảm bảo–phát hành:

| Bảng | Trường | Ghi khi nào |
|---|---|---|
| LicenseRecord | id; nhánh quyền từng đầu vào; giấy phép nhạc; đồng thuận giọng clone; điều khoản DV; evidence_ref | kỹ sư ghi, đạo diễn kiểm — đầu vào của Cổng 3 |
| Approval | id; approver_role; approver_kind (human\|agent); đối tượng; kết quả; evidence_ref | duyệt theo thẩm quyền — Cổng 2/3 bắt buộc human |
| AudioTake | id; câu thoại; giọng; file; ngày; chất lượng | khi ghi giọng |
| ModelSnapshot | id; model+phiên bản; giá kèm ngày + URL nguồn; quyền thương mại output; source_path | đổi model **và định kỳ hàng tuần** |
| DistributionVersion | id; kênh; thông số kỹ thuật; phụ đề; nhãn AI; ngày xuất; link | tại GĐ9 |

Bốn quy tắc vận hành (nguyên văn tinh thần ch08):

1. PromptVersion chỉ phụ thêm: sửa prompt là thêm phiên bản mới; cặp prompt cũ +
   seed cũ là cách duy nhất tái lập kết quả đã duyệt; seed không thay thế tham chiếu ảnh.
2. GenerationRun vừa là biên bản kỹ thuật vừa là sổ chi phí: chi phí mỗi shot dùng
   được chỉ tính nổi khi **mọi** lần sinh, kể cả take hỏng, nằm trong bảng.
3. ModelSnapshot tồn tại vì giá và quyền thương mại đổi liên tục: con số chi phí nào
   không truy về snapshot có ngày thì không dùng để tư vấn.
4. LicenseRecord và Approval là cặp bằng chứng: Cổng 3 không ký trên cảm tính mà ký trên bản ghi.

## 8.3 Ba trạng thái tài sản

Thứ tự một chiều: `draft` → `locked` (chốt làm mốc) → `approved` (đã duyệt kèm
bản ghi Approval). Chỉ `approved` nạp giai đoạn sau; `locked` chưa approved không
thỏa validate tham chiếu. Mở lock: chủ sở hữu + đạo diễn chấp thuận + lý do vào audit trail.

## 8.4 Năm quy tắc bàn giao

1. Bàn giao bằng **artifact có ID + trạng thái** trong sổ cái, không bằng miệng.
2. Hai vòng duyệt T1/T2: người tạo tự kiểm trước, chủ trì giai đoạn duyệt sau.
3. Feedback mô tả **vấn đề**, không mô tả cách sửa.
4. Không vượt cửa ải: đầu vào không đạt → trả về giai đoạn trước.
5. Mở lock theo đúng một quy tắc (quy tắc 8.3).

## 8.5 Trần take reshoot

Chuẩn 4–6 take (contact sheet); trần mặc định **6 take** — chỉ leo tới tối đa **10**
khi có DecisionLog ghi rõ (hero scene). Hero dừng sau 3 vòng thử không đạt → đổi
phương án (đổi ảnh mốc / prompt / thay cảnh). Khi phải sinh lại, gần như luôn quay
về viết lại cảnh ở GĐ2; trôi nhẹ dùng restyle trước khi sinh lại từ đầu.

## 8.6 Nguyên tắc truy vết

Một prompt muộn phải truy vết được về shot, keyframe và bản ghi continuity mà nó
phục vụ. Mỗi dòng trong sổ cái phải đi được theo cả hai chiều: từ shot về prompt,
và từ prompt về shot.
