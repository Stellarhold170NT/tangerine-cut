# Mẫu Prompt: Sinh shot I2V theo 10 loại cảnh (GĐ6)

Nguồn trích xuất: `book/manuscript/ch20-prompt-library.md` (§20.6) và `book/manuscript/ch13-sinh-shot.md` (§13.1).

---

## Mẫu chung — Shot đơn (I2V với khung đầu `approved`)

```text
[SHOT SIZE], [ANGLE], [CAMERA MOVE]. [CHARACTER 50-80 WORDS VERBATIM] [ONE ACTION with visible
start and end, spatial direction included]. [SETTING, one line from the plate]. [KEY LIGHT with
direction]. Photorealistic, sharp, vertical 9:16, no text, no background music.
```

- **Lỗi chung:** Thay mô tả khóa bằng lời viết lại; dùng từ nối `then` khiến model gộp beat.
- **Tiêu chí nghiệm thu chung (5 câu hỏi Chương 13):** Khớp dòng shot list; qua checklist 5 loại nhất quán; không artifact hay chữ lạ tự sinh; khớp plate; đúng beat cảm xúc — sau đó gắn nhãn `keep` / `maybe` / `reject` vào `GenerationRun`.

---

## 10 mẫu cảnh tiêu biểu

### Cảnh 1 — Soi gương (tình huống lột xác)
```text
Medium close-up, slow push-in toward a bathroom mirror. [CHARACTER] studies their reflection,
swallows, lips muttering; the reflection matches exactly — same angle, outfit, lighting.
```
- **Lỗi thường gặp:** Hình phản chiếu thành người thứ hai (nên sinh ảnh mốc có sẵn phản chiếu đúng trước).
- **Tiêu chí chấm:** Dừng khung — phản chiếu khớp gương mặt thật về hướng nhìn, trang phục và ánh sáng; lệch một chi tiết là hỏng.

### Cảnh 2 — Đối thoại đôi (shot/reverse-shot)
```text
Over-the-shoulder from [CHARACTER A], static camera. [CHARACTER B 50-80 WORDS] stands left of
frame, speaking with suppressed anger toward A's blurred shoulder.
```
- **Lỗi thường gặp:** Để hai nhân vật cùng nói chính diện trong một khung hình.
- **Tiêu chí chấm:** Đặt hai shot cạnh nhau — hướng nhìn giữ đúng một phía khung theo trục 180 độ; ngược trục là hỏng.

### Cảnh 3 — Đi bộ theo sau (tracking)
```text
Full shot, eye level, tracking: camera follows behind the character at walking speed.
[CHARACTER] walks down a school hallway, shoulders slumped, eyes on the floor.
```
- **Lỗi thường gặp:** Gương mặt trôi giữa clip dài (cắt hai shot, nối bằng khung cuối–khung đầu).
- **Tiêu chí chấm:** Nhận dạng ổn định trọn beat 3–5 giây.

### Cảnh 4 — Chuyển hình (I2V hai khung first/last)
Hai khung là ảnh mốc hai trạng thái có cùng vị trí đứng và cỡ cảnh.
```text
Medium close-up, static camera, the character steps through a band of harsh sunlight; stepping
out of it, outfit, hair and lighting shift to the second state; one continuous take, no cuts.
```
- **Lỗi thường gặp:** Khung cuối khác vị trí đứng hoặc cỡ cảnh so với khung đầu.
- **Tiêu chí chấm:** Khung đầu khớp `[KHUNG ĐẦU]`, khung cuối khớp `[KHUNG CUỐI]`; một cú quay liền không cắt xen; biến đổi diễn ra trong dải sáng.

### Cảnh 5 — Biến hình (chuỗi ba shot)
```text
Shot 1 — Close-up, slight low angle, static: [CHARACTER] draws a deep breath, eyes shifting to
amber under moonlight.
Shot 2 — Extreme close-up of one eye: the pupil contracts.
Shot 3 — Wide shot, high angle, static: the silhouette hunches against the moonlit ground.
```
- **Lỗi thường gặp:** Gộp cả quá trình biến hình vào một prompt dài làm méo mặt và tay.
- **Tiêu chí chấm:** Mỗi shot khớp mô tả riêng; với cảnh chủ lực dừng sau 3 vòng nếu chưa đạt để đổi thiết kế cảnh.

### Cảnh 6 — Hồi tưởng (palette riêng)
```text
Medium close-up, eye level, static. [CHARACTER younger version — white school uniform, hair
loose] stands under a tree, smiling, wind stirring hair. Soft morning light, washed-out amber
tint — the flashback line's own palette.
```
- **Lỗi thường gặp:** Dùng chung bảng màu với tuyến hiện tại.
- **Tiêu chí chấm:** Khóa nhận dạng gương mặt không trôi; khác biệt với tuyến hiện tại chỉ nằm ở trang phục và bảng màu.

### Cảnh 7 — Cận mặt khóc (shot chủ lực thể loại dọc)
```text
Close-up, eye level, very slow push-in on the eyes. [CHARACTER] crying suppressed: jaw clenched,
a tear rolling down the right cheek, rapid blinking; eyes bright, reflecting the [KEY LIGHT].
```
- **Lỗi thường gặp:** Giọt nước mắt đổi bên giữa các take.
- **Tiêu chí chấm:** Chuẩn trôi nhận dạng bằng 0; giọt nước mắt giữ đúng một bên qua mọi take dùng của shot.

### Cảnh 8 — Hành động (chuỗi ba shot có insert — ngoại lệ kiểm soát)
```text
Shot 1 — Medium shot, static: [A] swings a slap toward the left of frame.
Shot 2 — Insert ECU: A's hand sweeps across [B]'s cheek, B's head snaps right.
Shot 3 — Close-up: [B] with a red cheek, glaring up in fury. All static, plausible physics.
```
- **Lỗi thường gặp:** Cố sinh trọn cú tát trong một clip duy nhất làm méo tay.
- **Tiêu chí chấm:** Phần tiếp xúc được insert che; mỗi shot đúng một động tác, một nhân vật rõ nét; tay không méo ở khung dừng.

### Cảnh 9 — Cảnh nhóm (dàn theo chiều sâu)
```text
Wide shot, eye level, static. Six hockey players in black jerseys form a half circle around
[LEAD], staged in depth, no two shoulder to shoulder. Each has one clear marker — [JERSEY NUMBER,
HEIGHT, HAIR]. All look at the lead for two to three seconds.
```
- **Lỗi thường gặp:** Trộn đặc điểm giữa các nhân vật (lỗi `BLOCKER` A14).
- **Tiêu chí chấm:** Mỗi người có dấu phân biệt rõ ràng soi ra được trên clip; không ai đứng ngang chạm vai; không xuất hiện lỗi A14.

### Cảnh 10 — Kết cliffhanger (push-in, đóng băng biểu cảm)
```text
Close-up, eye level, fast push-in on the eyes. [CHARACTER] hears news from the phone, pupils
dilate, lips part, head lifting toward frame right; one bead of sweat rolls at the temple. Final
frame stops at the peak of the expression.
```
- **Lỗi thường gặp:** Biểu cảm vuột qua đỉnh trước khi cắt.
- **Tiêu chí chấm:** Khung cuối dừng đúng đỉnh biểu cảm; thoại và phụ đề cắt trước khi câu hỏi được trả lời.
