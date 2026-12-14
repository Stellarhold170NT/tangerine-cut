---
name: viet-prompt
description: Quy chuẩn viết, quản lý phiên bản và chuyển đổi cú pháp prompt theo từng giai đoạn sản xuất phim AI, biên dịch trực tiếp từ Chương 10, 11, 13 và 20.
source_chapters: [ch09, ch10, ch11, ch13, ch20]
watches:
  paths:
    - "book/manuscript/ch09-phan-tich-kich-ban.md"
    - "book/manuscript/ch10-sinh-anh.md"
    - "book/manuscript/ch11-khoa-nhat-quan.md"
    - "book/manuscript/ch13-sinh-shot.md"
    - "book/manuscript/ch20-prompt-library.md"
review_after: 120d
---

# Quy chuẩn viết Prompt (`viet-prompt`)

Kỹ năng này chuẩn hóa toàn bộ câu lệnh gọi AI trong quy trình 9 giai đoạn, biến mỗi lần gọi model thành một đơn vị công việc có đầu vào cố định, phiên bản truy vết và tiêu chí nghiệm thu đo được.

## 1. Biểu mẫu 6 mục bắt buộc (Chương 20 §20.1)

Mọi prompt chuẩn đưa vào sử dụng phải có đủ 6 mục:

1. **MỤC ĐÍCH:** Prompt giải quyết việc gì.
2. **ĐẦU VÀO:** Các tài sản và trường dữ liệu bắt buộc phải điền trước khi chạy.
3. **PROMPT ĐẦY ĐỦ:** Nguyên bản copy-paste, ghi rõ ngôn ngữ sử dụng.
4. **ĐẦU RA MONG ĐỢI:** Hình dạng và định dạng kết quả đạt chuẩn.
5. **LỖI THƯỜNG GẶP:** Các kiểu hỏng đã ghi nhận trên model.
6. **TIÊU CHÍ CHẤM:** Điều kiện nghiệm thu gắn phép kiểm đo được (đếm số dòng, đối chiếu khung, ngưỡng điểm). Cấm dùng chữ mơ hồ như "đẹp", "tốt", "hợp lý".

## 2. Placeholder thống nhất và kỷ luật ngôn ngữ

- `[MÔ TẢ NHÂN VẬT]`: Dán **nguyên văn** đoạn 50–80 từ đã khóa trong bible nhân vật (Chương 10–11). Tuyệt đối không viết lại bằng từ khác.
- `[BỐI CẢNH]`: Một dòng mô tả từ *location plate*.
- `[KEY LIGHT]`: Cụm ánh sáng chuẩn kèm hướng sáng cụ thể.
- `[KHUNG ĐẦU]`, `[KHUNG CUỐI]`: Đường dẫn ảnh mốc đã ở trạng thái `approved`.
- `[PALETTE]`: 3–5 màu gọi rõ tên màu (không viết chung chung như "ấm áp").
- **Ngôn ngữ chia hai lớp:**
  - **Tiếng Việt:** Khâu suy luận (GĐ1 phân tích tập gốc, GĐ2 kịch bản, GĐ5 chọn fallback khẩu hình, GĐ8 sàng lọc QC, đặt tên phim, kịch bản quảng cáo).
  - **Tiếng Anh:** Khâu sinh ảnh và sinh video (GĐ3a, GĐ6).

### 2b. Quy trình `Master Shot → Crop / Shot Chaining` (khóa nhất quán GĐ3b)

Để khóa cứng **ánh sáng, hướng phương tiện, kích thước đạo cụ và bố cục không gian** giữa các shot trong cùng một bối cảnh mà không phải sửa prompt nhiều lượt:

1. **Chốt 1 Master Shot 2K (`1440×2560`) cho mỗi bối cảnh chính:** Khóa sẵn hướng xe/vật thể (`front hood facing LEFT`), hướng nắng cố định (copy-paste nguyên văn 1 cụm ánh sáng cho toàn cảnh) và tỷ lệ nhân vật–đạo cụ.
2. **Tầng 1 — Crop trực tiếp từ Master 2K ra Trung cảnh (`0 lượt bấm`):** Khi xuất video `720p` (`720×1280`), ảnh Master 2K dư gấp 4 lần điểm ảnh — được phép crop còn 50–60% khung gốc để lấy trung cảnh nhân vật/khung đôi với độ nhất quán ánh sáng & hướng vật thể tuyệt đối 100% (không crop quá sâu dưới 25% khung gốc).
3. **Tầng 2 — Shot Chaining cho Cận mặt / góc đổi:** Nạp **chính Master Shot (hoặc shot liền trước đã chốt) + `CHAR` anchor** làm ref; **tháo bỏ `LOC` toàn cảnh rộng** khỏi shot cận mặt và **không nhắc bộ phận nằm ngoài khung** (`boots`, `legs`, `ground`) để tránh model tự kéo lùi camera ra xa. Xem chi tiết tại [02-tang-anh.md](references/02-tang-anh.md).

## 3. Công thức prompt video 7 thành phần và 7 quy tắc vàng (Chương 13 §13.1)

Cấu trúc chuẩn cho mọi prompt sinh shot (GĐ6):

```text
[Cỡ cảnh], [Góc máy], [Chuyển động máy]. [MÔ TẢ NHÂN VẬT 50-80 từ nguyên văn] [Một hành động có điểm đầu–cuối rõ hướng]. [BỐI CẢNH]. [KEY LIGHT kèm hướng]. Photorealistic, sharp, vertical 9:16, no text, no background music.
```

Bảy quy tắc bắt buộc khi viết prompt video:

1. **Chỉ mô tả cái nhìn thấy được:** Thay khái niệm trừu tượng ("buồn bã") bằng chi tiết hình ảnh ("môi mím, nhìn xuống, vai xệ").
2. **Một động tác, một chuyển động máy mỗi clip:** Bỏ các từ nối thời gian ("rồi", "sau đó", "then"). Cảnh nhiều nhịp tách thành nhiều shot.
3. **Viết khẳng định thay vì phủ định:** Viết `static camera` thay vì `no shake`. Chỉ giữ hai câu phủ định chuẩn: `no text`, `no background music`.
4. **Đặt chi tiết quan trọng nhất trong 20–30 từ đầu.**
5. **Gắn hướng không gian tường minh** để giữ trục 180 độ (`looking toward frame right`, `standing left of frame`).
6. **Nhắc lại tông màu và `[KEY LIGHT]`** ngay cả khi đã nạp ảnh mốc đầu vào.
7. **Viết đúng beat 3–5 giây của animatic**, kết thúc ở trạng thái hình ảnh rõ ràng để làm điểm nối cho shot sau.

### 3b. Multi-shot Timestamp Prompt (Seedance 2.0 / 2.5 — chế độ `m2v`)

Khi làm phim ngắn dọc nhịp nhanh (1,5–2,5 giây/góc) trên model hỗ trợ cắt đa cú máy như **Seedance 2.0 / 2.5**, được phép gom **tối đa 2–3 góc cắt trong 1 clip 5–6 giây** thay vì tách rời từng clip để giữ nhịp dựng và tiết kiệm credit:

```text
0-2s: [SHOT SIZE 1], [ANGLE 1] from {{node:REF_1}} — [ONE ACTION].
2-4s: Hard cut to [SHOT SIZE 2], [ANGLE 2] from {{node:REF_2}} — [ONE ACTION / REACTION].
4-6s: Hard cut to [INSERT / SHOT SIZE 3] from {{node:REF_3}} — [ONE PEAK DETAIL].
[KEY LIGHT]. Photorealistic, sharp, vertical 9:16, no text, no background music.
```

- **Quy tắc bắt buộc:** Tối đa **2–3 góc trong 5–6 giây** (nhồi >3 góc dễ gây chớp loạn); mỗi góc chính ghim 1 ảnh mốc (`approved`) đúng cỡ cảnh và **tháo bỏ ảnh ref có góc máy xung đột**; mọi file audio gắn lip-sync (`m2v`) phải dài **tối thiểu `2.0s`** (câu ngắn hơn phải đệm khoảng lặng cuối file lên `~2.3s`, không kéo giãn tốc độ giọng). Xem mẫu chi tiết tại [03-sinh-shot-i2v.md](references/03-sinh-shot-i2v.md).

## 4. Chuyển đổi cú pháp theo từng công cụ (Chương 20 §20.10)

| Công cụ | Khác biệt cú pháp chính | Điều chỉnh khi chuyển từ bản chuẩn |
|---|---|---|
| **Gemini** (phân tích, QC) | Hỏi theo mốc `mm:ss`; giữ tiếng Việt; chống bịa bằng quy tắc trong prompt | Thêm mục `BẤT NHẤT QUÁN` ở cuối |
| **ChatGPT** (kịch bản, fallback, ads) | Mạnh với đầu mục in hoa, bảng kiểm cuối bài, đầu ra dạng bảng | Thêm lệnh `XUẤT THEO BẢNG` |
| **Nano Banana** (ảnh, sửa ảnh) | Sửa ảnh hội thoại nhiều lượt; luôn kèm `keep ... exactly the same` | Tách chuỗi sửa thành nhiều lượt, mỗi lượt một thay đổi |
| **Seedream 4.0** (ảnh) | Ưu tiên tiếng Anh; cố định seed, denoise dưới 0,6 | Dán mô tả nguyên văn; ghi seed vào `GenerationRun` |
| **Midjourney** (ảnh, dự phòng) | Câu ngắn; tham chiếu qua `--oref` (1 ảnh/prompt, trọng số mặc định 100) | Chỉ dùng làm đường dự phòng |
| **Kling 3.0 / 4.0** (video) | Khai báo vai trò tài sản (`@Image1 giữ bố cục, @Image2 giữ gương mặt`); tối đa 15 tài sản, 10 keyframe; native audio không có tiếng Việt | Thêm dòng vai trò khi nạp đa ảnh; gắn giọng vào element |
| **Runway** (video) | Câu tự nhiên theo cấu trúc "máy quay làm gì khi chủ thể làm gì"; phủ định xử lý ngược | Bỏ nhồi từ khóa; viết `static camera`, một động tác mỗi clip |
| **Veo 3.1** (video) | Ingredients 3 ảnh tham chiếu; hỗ trợ first/last frame và thoại native | Viết thoại nguyên văn khi dùng native audio |
| **Seedance 2.0 / 2.5** (video) | Native audio bật mặc định (tắt ở GĐ7 khi dùng master TTS); đa tham chiếu `m2v` tới 9 ảnh, 3 video, 3 audio; hỗ trợ **Multi-shot Timestamp (`0-2s / 2-4s / 4-6s` + `Hard cut to`)** | Nạp ảnh ref đúng góc máy; audio lip-sync tối thiểu `≥ 2.0s` (đệm đuôi nếu ngắn); tối đa 2–3 góc cắt trong clip 5–6s |
| **Luma** (video) | Chu trình 5–10–1: nhiều biến thể rẻ để khám phá, cấu hình đắt cho bản cuối | Thử ở bản Fast, take chốt mới lên 1080p |

> Lưu ý: Khâu lip-sync không nhận prompt chữ; chất lượng phụ thuộc vào bản ghi TTS đầu vào (tiếng Việt dùng ElevenLabs v3, v4, v4 Turbo, Flash v2.5 hoặc Turbo v2.5; không dùng Multilingual v2).

## 5. Kỷ luật sổ cái và điều kiện dừng

- Mọi bản sửa prompt đều ghi thành bản ghi `PromptVersion` mới theo quy tắc **chỉ phụ thêm (append-only)**; không sửa đè prompt cũ.
- Đổi prompt của shot đã ở trạng thái `locked` là thao tác mở khóa, bắt buộc ghi lý do vào `AuditLog`.
- Áp dụng **quy tắc 3 vòng** cho prompt: sau 3 vòng sửa mà đầu ra vẫn hỏng, dừng tối ưu câu chữ và quay về GĐ2 viết lại cảnh theo [PB-02](../../playbooks/pb-02-viet-lai-canh.md).

## 6. Thư viện mẫu theo giai đoạn (`references/`)

- [01-phan-tich-va-kich-ban.md](references/01-phan-tich-va-kich-ban.md) — Prompt GĐ1 (phân tích 4 bảng), GĐ2 (dựng kịch bản từ đặc tả), GĐ5 (chọn fallback khẩu hình 8 cấp).
- [02-tang-anh.md](references/02-tang-anh.md) — Prompt GĐ3a: Character sheet 3 góc, Location plate, Sửa ảnh theo lệnh.
- [03-sinh-shot-i2v.md](references/03-sinh-shot-i2v.md) — Prompt GĐ6: Mẫu chung shot đơn và 10 kịch bản cảnh tiêu biểu.
- [04-qc-ten-phim-quang-cao.md](references/04-qc-ten-phim-quang-cao.md) — Prompt GĐ8 (sàng lọc QC 4 nhóm A/B/C/D), đặt tên phim và 8 biến thể quảng cáo 15 giây.
