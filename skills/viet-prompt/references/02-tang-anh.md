# Mẫu Prompt: Ba prompt tầng ảnh (GĐ3a)

Nguồn trích xuất: `book/manuscript/ch20-prompt-library.md` (§20.4). Tầng ảnh là tầng chi phí thấp nhất nhưng quyết định độ nhất quán của toàn bộ các shot video về sau.

---

## 1. Character sheet (3 góc trên nền xám)

- **MỤC ĐÍCH:** Sinh sheet ba góc của một nhân vật trên nền xám trung tính, làm gốc cho mọi ảnh sau.
- **ĐẦU VÀO:** Đoạn mô tả chuẩn 50–80 từ từ bible và một chi tiết neo nhận dạng.
- **PROMPT ĐẦY ĐỦ (tiếng Anh):**

```text
Character sheet, three frames side by side on a neutral gray background, same person: left frame
close-up portrait; middle frame full-body front view, head NOT cropped; right frame back view.
Character: [PASTE 50-80 WORD DESCRIPTION]. Hair, outfit and signature detail identical across all
three frames. Realistic photograph, sharp, even studio lighting, vertical 9:16, no text.
```

- **ĐẦU RA MONG ĐỢI:** Ba khung cùng một người, khung giữa không bị cắt đầu; nền xám trung tính để tránh ám màu nền sang các cảnh khác.
- **LỖI THƯỜNG GẶP:** Xuất hiện gương mặt thứ hai ở khung phụ; chi tiết neo bị mất ở khung lưng; nhồi 9 ô nhiều góc làm vỡ chi tiết mặt.
- **TIÊU CHÍ CHẤM:** Soi từng khung ở mức phóng 100%: cả ba khung là cùng một người; chi tiết neo xuất hiện đúng ở cả ba góc; bàn tay đủ năm ngón; ba mốc hay trôi (chân tóc, quai hàm, tai) không lệch giữa các khung. Hỏng bất kỳ phép kiểm nào thì sinh lại cả sheet từ prompt gốc, không vá lẻ.

---

## 2. Location plate (Ảnh bối cảnh không người)

- **MỤC ĐÍCH:** Sinh ảnh bối cảnh chuẩn không có người, chốt trước hướng nắng, bảng màu và vị trí đạo cụ.
- **ĐẦU VÀO:** Mô tả bối cảnh từ bible.
- **PROMPT ĐẦY ĐỦ (tiếng Anh):**

```text
Photorealistic cinematic still: [SPACE], late afternoon, sunlight slanting from the left of
frame. Dominant palette: [3-5 NAMED COLORS]. [FURNITURE AND PROPS WITH POSITIONS]. No people,
vertical 9:16, sharp detail, no text.
```

- **ĐẦU RA MONG ĐỢI:** Một plate cho mỗi bối cảnh; cùng một căn phòng ở hai thời điểm khác nhau phải có hai plate riêng.
- **LỖI THƯỜNG GẶP:** Quên chốt hướng sáng khiến các shot ngược bóng nhau; mô tả màu chung chung ("ấm áp") không tái lập được; thiếu vị trí đạo cụ ký.
- **TIÊU CHÍ CHẤM:** Đặt khung đầu cạnh plate, khớp cả ba yếu tố: hướng sáng, tông màu và vị trí đạo cụ; không có người trong khung; cạnh ngắn tối thiểu 1.024 pixel (khuyến nghị 2K cho khung đầu 1080p).

---

## 3. Sửa ảnh theo lệnh (Một lệnh một thay đổi)

- **MỤC ĐÍCH:** Sửa ảnh có kiểm soát (đổi trang phục, biểu cảm, đạo cụ) từ bản anchor đã khóa.
- **ĐẦU VÀO:** Ảnh anchor ở trạng thái `locked` và đúng **một** thay đổi.
- **PROMPT ĐẦY ĐỦ (tiếng Anh):**

```text
Edit: replace the character's white shirt with a dark gray wool coat over the black tee. Only
change the outfit; keep the face, hairstyle, body, pose, lighting and background exactly the same.
Realistic photograph, sharp, no text.
```

Biến thể đổi biểu cảm:

```text
Edit: change the expression to suppressed fear — widened eyes, pressed lips, slightly raised
shoulders. Only change the face region; keep everything else identical.
```

- **LỖI THƯỜNG GẶP:** Ghép nhiều thay đổi vào một lệnh khiến model tự sáng tác; sửa chồng nhiều lớp làm sai số tích tụ ở khuôn mặt; quên cụm ràng buộc `keep ... exactly the same`.
- **TIÊU CHÍ CHẤM:** Đặt cạnh anchor, ba vùng dễ trôi (gương mặt, bàn tay, đạo cụ ký) phải giữ nguyên; chỉ vùng được lệnh thay đổi mới khác. Tối đa 3 vòng sửa, quá 3 vòng thì quay lại sinh mới sheet.
