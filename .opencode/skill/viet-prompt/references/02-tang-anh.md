# Mẫu Prompt và Quy chuẩn tầng ảnh (GĐ3a)

Nguồn trích xuất đầy đủ: `book/manuscript/ch10-sinh-anh.md` (§10.1–§10.4) và `book/manuscript/ch20-prompt-library.md` (§20.4). Tầng ảnh là tầng chi phí thấp nhất nhưng quyết định độ nhất quán của toàn bộ các shot video về sau.

---

## 1. Character sheet 3 góc trên nền xám trung tính

- **MỤC ĐÍCH:** Sinh sheet ba góc của một nhân vật ở trạng thái trung lập (tóc gọn, mặt sạch, trang phục gốc) kèm một chi tiết neo nhỏ dễ nhận diện.
- **ĐẦU VÀO:** Đoạn mô tả chuẩn 50–80 từ nguyên văn từ bible nhân vật.
- **PROMPT TIẾNG ANH (chạy sản xuất):**

```text
Character sheet, three frames side by side on a neutral gray background, same person: left frame
close-up portrait; middle frame full-body front view, head NOT cropped; right frame back view.
Character: [PASTE 50-80 WORD DESCRIPTION]. Hair, outfit and signature detail identical across all
three frames. Realistic photograph, sharp, even studio lighting, vertical 9:16, no text.
```

- **BẢN TIẾNG VIỆT ĐỐI CHIẾU (Chương 10 §10.1):**

```text
Ảnh character sheet gồm ba khung đứng cạnh nhau trên nền xám trung tính, cùng một nhân vật:
khung trái là chân dung cận chính diện; khung giữa là thân toàn phần chính diện, KHÔNG chụp
đầu; khung phải là nhìn từ lưng. Nhân vật: [dán mô tả 50–80 từ]. Tóc, trang phục và chi tiết
neo giống hệt nhau ở cả ba khung. Ảnh chụp thực tế sắc nét, ánh sáng studio dịu và đều, khung
dọc 9:16, không có chữ.
```

- **TIÊU CHÍ CHẤM:** Soi từng khung ở mức phóng 100%: cả ba khung cùng một người; chi tiết neo đúng ở cả ba góc; bàn tay đủ năm ngón; ba mốc hay trôi (chân tóc, quai hàm, tai) không lệch. Hỏng bất kỳ phép kiểm nào thì sinh lại cả sheet, không vá lẻ. Thử nhân vật ở ít nhất 3 bối cảnh trước khi chốt `locked`.

---

## 2. Location plate (Ảnh bối cảnh không người)

- **MỤC ĐÍCH:** Tạo hồ sơ bối cảnh ba lớp gồm plate không người, cụm `[KEY LIGHT]` kèm hướng sáng và bảng `[PALETTE]` 3–5 màu gọi rõ tên.
- **ĐẦU VÀO:** Mô tả bối cảnh từ bible (cùng một phòng ở hai thời điểm sáng/đêm phải tạo hai plate riêng).
- **PROMPT TIẾNG ANH (chạy sản xuất):**

```text
Photorealistic cinematic still: [SPACE], late afternoon, sunlight slanting from the left of
frame. Dominant palette: [3-5 NAMED COLORS]. [FURNITURE AND PROPS WITH POSITIONS]. No people,
vertical 9:16, sharp detail, no text.
```

- **BẢN TIẾNG VIỆT ĐỐI CHIẾU (Chương 10 §10.3):**

```text
Ảnh chụp thực tế phong cách điện ảnh: phòng khách căn hộ cũ, buổi chiều muộn, nắng xiên qua
rèm voan từ bên trái khung hình. Tông màu chủ đạo: nâu gỗ, be, cam nhạt. Ghế sofa vải xám,
bàn gỗ thấp, một chiếc điện thoại úp trên bàn, cây kim tiền ở góc phải. Không có người, khung
dọc 9:16, chi tiết rõ, không có chữ.
```

- **TIÊU CHÍ CHẤM:** Khớp hướng sáng, bảng màu và vị trí đạo cụ ký; không có người trong khung; cạnh ngắn tối thiểu 1.024 pixel (khuyến nghị 2K cho khung đầu 1080p).

---

## 3. Sửa ảnh có kiểm soát (7 quy tắc + 2 prompt mẫu — Chương 10 §10.2)

### Bảy quy tắc bắt buộc khi sửa ảnh
1. **Một lệnh, một thay đổi:** Không ghép đổi áo, đổi tóc và đổi phông trong cùng một lệnh.
2. **Luôn sửa từ bản anchor `locked`:** Không sửa chồng nhiều lớp lên ảnh đã sửa để tránh sai số tích tụ ở gương mặt.
3. **Viết biên giới hạn tường minh:** Luôn kèm cụm `Only change ...; keep the face, hairstyle, body, pose, lighting and background exactly the same.`
4. **Soi 3 vùng rủi ro sau mỗi lần sửa:** Đặt cạnh anchor, kiểm tra mắt, quai hàm, đường chân tóc; lệch một vùng là hủy.
5. **Ghi đủ `GenerationRun` và `PromptVersion` (append-only).**
6. **Cố định seed khi cần tái lập biến thể đã duyệt** (nhưng seed không thay thế tham chiếu ảnh).
7. **Quy tắc 3 vòng:** Tối đa 3 vòng sửa mỗi ảnh; quá 3 vòng phải quay về sinh lại sheet gốc.

### Hai prompt mẫu (Đổi trang phục và Đổi biểu cảm)

```text
Edit: replace the character's white shirt with a dark gray wool coat over the black tee. Only
change the outfit; keep the face, hairstyle, body, pose, lighting and background exactly the same.
Realistic photograph, sharp, no text.
```

```text
Edit: change the expression to suppressed fear — widened eyes, pressed lips, slightly raised
shoulders. Only change the face region; keep everything else identical.
```

### Thư viện biểu cảm chủ lực
Từ anchor trung lập, sinh trước 6–8 biểu cảm hay gặp (bình thản, căng thẳng, sốc, giận dữ, bật khóc, cười cay đắng, nhìn xa trống rỗng), duyệt qua cổng ảnh mốc và lưu vào sổ cái để lấy làm khung đầu cho GĐ6.

---

## 4. Checklist 5 nhóm của Cổng duyệt ảnh mốc (Chương 10 §10.4)

Kỹ sư tự kiểm để chuyển `draft` → `locked`; Đạo diễn AI duyệt chéo và ký `Approval` để chuyển `approved`:

1. **Nhận dạng:** Khớp anchor gốc; chi tiết neo nguyên vẹn; tay đủ 5 ngón; không biến dạng miệng, răng, đồng tử.
2. **Trang phục và đạo cụ:** Khớp bible; đường may và lớp áo không lệch; đạo cụ đúng mini-anchor.
3. **Ánh sáng và bảng màu:** Hướng nắng và `[KEY LIGHT]` khớp plate; màu nằm trong 3–5 màu của `[PALETTE]`.
4. **Kỹ thuật file:** Đúng khung dọc 9:16; cạnh ngắn ≥ 1.024 px (khuyến nghị 2K); không chữ, không watermark hiển thị, không artifact.
5. **Phong cách và pháp lý:** Đồng nhất chất phim toàn tập; gương mặt hoàn toàn tổng hợp (không giống người thật nhận diện được); giữ nguyên SynthID / C2PA (tuyệt đối không tẩy dấu nước ẩn) và đủ `LicenseRecord`.

---

## 5. Quy trình `Master Shot → Crop / Shot Chaining` (khóa nhất quán khi sinh First Frame)

Khi sinh chuỗi ảnh khung đầu (First Frame) trong cùng một bối cảnh, tránh sinh từng shot độc lập từ ảnh nền xám rời (`CHAR` + `PROP` + `LOC`) vì model sẽ tự đoán lại kích thước đạo cụ, hướng phương tiện và hướng nắng ở mỗi lượt. Áp dụng quy trình 2 tầng sau:

1. **Bước 0 — Khóa 1 tấm Master Shot 2K (`1440×2560`) cho mỗi cảnh:** Chốt duy nhất 1 tấm có đủ bối cảnh, hướng phương tiện tường minh (`front hood facing LEFT`), tỷ lệ đạo cụ chính và **một cụm ánh sáng cố định duy nhất** (dán nguyên văn qua mọi shot cùng cảnh).
2. **Tầng 1 — Crop từ Master 2K ra Trung cảnh (`0 credit`, nhất quán 100%):** Do video đầu ra `720p` (`720×1280`), ảnh Master 2K cho phép crop gọn 40–50% rìa/bầu trời trống để tách trung cảnh từng nhân vật hoặc khung đôi mà không giảm độ nét và giữ khớp 100% ánh sáng + hướng xe. Không crop sâu dưới 25% diện tích khung gốc kẻo bệt chi tiết mặt.
3. **Tầng 2 — Shot Chaining cho Cận mặt / Góc nối liền:**
   - **Đạo cụ & trang phục:** Nối thẳng shot đã chốt đúng tỷ lệ đạo cụ (thay vì `PROP` chụp rời) làm ref cho các shot tiếp theo.
   - **Cận mặt / Cú tilt-up nối cảnh:** Nạp `[SHOT LIỀN TRƯỚC]` (hoặc `[MASTER SHOT]`) + `[CHAR]` làm ref; **bắt buộc tháo bỏ ref `LOC` toàn cảnh rộng** (vì ảnh ref toàn cảnh kéo lùi góc máy và áp đặt bố cục đối xứng giữa đường).
   - **Khóa biên cắt khung hình:** Trong shot cận mặt (`Tight medium close-up`, `Cowboy shot`), **cấm nhắc các bộ phận nằm ngoài khung** (`boots`, `lower legs`, `shoes`, `street ground`) và thêm `85mm telephoto shallow depth of field` để model không tự zoom out.
