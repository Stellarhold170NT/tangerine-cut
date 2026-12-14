# Mẫu Prompt: Sinh shot I2V theo 10 loại cảnh (GĐ6)

Nguồn trích xuất đầy đủ: `book/manuscript/ch13-sinh-shot.md` (§13.1–§13.2) và `book/manuscript/ch20-prompt-library.md` (§20.6). Mỗi cảnh kèm bản tiếng Anh gọn để nạp model và lưu ý kỹ thuật/ràng buộc đầy đủ từ Chương 13.

---

## Mẫu chung — Shot đơn (I2V với khung đầu `approved`)

```text
[SHOT SIZE], [ANGLE], [CAMERA MOVE]. [CHARACTER 50-80 WORDS VERBATIM] [ONE ACTION with visible
start and end, spatial direction included]. [SETTING, one line from the plate]. [KEY LIGHT with
direction]. Photorealistic, sharp, vertical 9:16, no text, no background music.
```

- **Quy tắc I2V (Chương 13 §13.2):** Dùng I2V thay T2V bất cứ khi nào cần giữ nhân vật; mỗi shot chỉ nạp tài sản có mặt trong khung; sinh clip 5–8 giây cho shot 3–4 giây để có dư biên cắt; ưu tiên công cụ camera control thay vì chỉ mô tả chữ.
- **5 câu hỏi nghiệm thu take (Chương 13 §13.3):** (1) Khớp shot list (cỡ, góc, chuyển động, hướng nhìn, thời lượng); (2) Qua 5 loại nhất quán; (3) Không artifact, tay thừa, chữ lạ; (4) Khớp plate (ánh sáng, màu, đạo cụ); (5) Đúng beat cảm xúc (Đạo diễn AI chấm).

---

## 10 mẫu cảnh tiêu biểu

### Cảnh 1 — Soi gương (tình huống lột xác)
```text
Medium close-up, slow push-in toward a bathroom mirror. [CHARACTER 50-80 WORDS] stands before a
bathroom mirror, studies their reflection, swallows, lips muttering; the reflection matches
exactly — same angle, outfit, lighting. [SETTING: old apartment bathroom, gray-white tiles].
[KEY LIGHT: cold, even overhead light]. Photorealistic, sharp, vertical 9:16, no text, no background music.
```
- **Lưu ý Chương 13:** Phản chiếu do model tự dựng dễ biến thành "người thứ hai" — nên sinh trước ảnh mốc có sẵn phản chiếu đúng để làm khung đầu.
- **Tiêu chí chấm:** Dừng khung — phản chiếu khớp gương mặt thật về hướng nhìn, trang phục và ánh sáng; lệch một chi tiết là hỏng.

### Cảnh 2 — Đối thoại đôi (shot/reverse-shot giữ trục 180 độ)
```text
Over-the-shoulder from [CHARACTER A], eye level, static camera. [CHARACTER B 50-80 WORDS] stands
left of frame, looking toward frame right at A's blurred shoulder, speaking with suppressed anger;
A's shoulder and back of head blurred in lower foreground. [SETTING]. [KEY LIGHT].
Photorealistic, sharp, vertical 9:16, no text, no background music.
```
- **Lưu ý Chương 13:** Cú ngược lật vị trí (A đứng bên phải khung, nhìn sang trái) để khóa trục 180 độ ngay trong prompt; mỗi cú quay chỉ một người nói chính diện.
- **Tiêu chí chấm:** Đặt hai shot cạnh nhau — hướng nhìn giữ đúng một phía khung theo trục 180; ngược trục là hỏng.

### Cảnh 3 — Đi bộ theo sau (tracking)
```text
Full shot, eye level, tracking: camera follows behind the character at walking speed.
[CHARACTER 50-80 WORDS] walks slowly down a school hallway, shoulders slumped, eyes on the floor;
a few blurred students pass in the opposite direction. [SETTING: pale yellow hallway, lockers on right].
[KEY LIGHT: warm late-afternoon sunlight slanting from windows on frame right].
Photorealistic, sharp, smooth slow camera motion, vertical 9:16, no text, no background music.
```
- **Lưu ý Chương 13:** Gương mặt trôi ở đoạn dài thì cắt thành hai shot và nối bằng kỹ thuật khung cuối–khung đầu (*chaining*).
- **Tiêu chí chấm:** Nhận dạng ổn định trọn beat 3–5 giây.

### Cảnh 4 — Chuyển hình (I2V hai khung first/last)
Nạp `[KHUNG ĐẦU]` (trạng thái cũ) và `[KHUNG CUỐI]` (trạng thái mới) có cùng vị trí đứng và cỡ cảnh.
```text
Medium close-up, static camera, the character steps through a band of harsh sunlight from left
to right of frame; stepping out of it, outfit, hair and lighting shift to the second state;
one continuous take, no cuts. Photorealistic, sharp, vertical 9:16, no text, no background music.
```
- **Lưu ý Chương 13:** Ghim hai khung không bảo đảm gương mặt ở giữa không trôi; nếu khung cuối lệch vị trí đứng hoặc cỡ cảnh, model sẽ làm nhân vật trôi mạnh.
- **Tiêu chí chấm:** Khung đầu khớp `[KHUNG ĐẦU]`, khung cuối khớp `[KHUNG CUỐI]`; một take liền không cắt xen; biến đổi diễn ra trong dải sáng.

### Cảnh 5 — Biến hình (chuỗi 3 shot — cảnh chủ lực)
```text
Shot 1 — Close-up, slight low angle, static: [CHARACTER 50-80 WORDS] draws a deep breath, neck veins
tense, eyes shifting to amber under cold blue moonlight.
Shot 2 — Extreme close-up of one eye: the pupil contracts as golden light spreads across the iris.
Shot 3 — Wide shot, high angle, static: the silhouette hunches against the moonlit ground, long
shadow stretching toward camera. Photorealistic, sharp, vertical 9:16, no text.
```
- **Lưu ý Chương 13:** Không gộp cả quá trình biến hình vào một prompt dài (chắc chắn méo mặt và tay). Áp dụng ngân sách theo cảnh và điều kiện dừng 3 vòng.
- **Tiêu chí chấm:** Mỗi shot khớp mô tả riêng; dừng sau 3 vòng chưa đạt để đổi thiết kế cảnh.

### Cảnh 6 — Hồi tưởng (tuyến quá khứ với palette riêng)
```text
Medium close-up, eye level, static. [CHARACTER younger version — white school uniform, hair loose]
stands under a tree in a schoolyard, smiling softly as wind stirs hair. Soft morning light,
slightly backlit, washed-out warm amber tint — [PALETTE FLASHBACK]. Photorealistic, slightly soft
frame edges, vertical 9:16, no text, no background music.
```
- **Lưu ý Chương 13:** Hồi tưởng là bối cảnh độc lập trong bible (plate, palette, key light riêng); nhận dạng gương mặt vẫn khóa, chỉ trang phục và bảng màu thay đổi.
- **Tiêu chí chấm:** Khóa nhận dạng gương mặt không trôi; khác biệt với tuyến hiện tại chỉ nằm ở trang phục và bảng màu.

### Cảnh 7 — Cận mặt khóc (shot chủ lực thể loại dọc)
```text
Close-up, eye level, static with very slow push-in on the eyes. [CHARACTER 50-80 WORDS] crying
suppressed: jaw clenched, a tear rolling down the right cheek, rapid blinking, chest heaving;
eyes bright, reflecting [KEY LIGHT]. Soft [KEY LIGHT], no harsh facial shadows.
Photorealistic, sharp, vertical 9:16, no text, no background music.
```
- **Lưu ý Chương 13:** Cận mặt phóng đại mọi lỗi nên áp chuẩn trôi nhận dạng bằng 0; nếu có thoại, hình đổi đồng nghĩa phải chạy lại lip-sync.
- **Tiêu chí chấm:** Không trôi nhận dạng; giọt nước mắt giữ đúng một bên qua mọi take dùng của shot.

### Cảnh 8 — Hành động (chuỗi 3 shot có insert — ngoại lệ kiểm soát)
```text
Shot 1 — Medium shot, slight high angle, static: [CHARACTER A] swings a slap toward the left of frame.
Shot 2 — Insert ECU: A's hand sweeps across [CHARACTER B]'s cheek, B's head snaps right, a few droplets scatter.
Shot 3 — Close-up, low angle, static: [CHARACTER B] with a red cheek, eyes glaring up in fury.
All three shots static camera, fast plausible physics. Photorealistic, vertical 9:16, no text.
```
- **Điều kiện ngoại lệ kiểm soát (Chương 9 & 13):** Chỉ mở khi người phụ trách kịch bản ghi rõ trên shot list, mỗi shot 1 động tác, 1 nhân vật rõ nét, insert che phần tiếp xúc, chấp nhận ngân sách reshoot gấp 1,5–2 lần và chỉ thử ở cảnh chủ lực.
- **Tiêu chí chấm:** Phần tiếp xúc thật bị insert che; tay không méo ở khung dừng.

### Cảnh 9 — Cảnh nhóm (dàn theo chiều sâu — ngoại lệ kiểm soát)
```text
Wide shot, eye level, static. Six hockey players in black jerseys form a half circle around [LEAD],
staged in depth (closer figures larger, no two shoulder to shoulder). Each has one clear marker —
[JERSEY NUMBER, HEIGHT, HAIR]. All look at the lead, no one speaks. [KEY LIGHT]. Hold 2 to 3 seconds.
Photorealistic, sharp, vertical 9:16, no text.
```
- **Điều kiện ngoại lệ kiểm soát (Chương 9 & 13):** Toàn cảnh ngắn 2–3 giây, không ai nói, mọi ánh nhìn đổ về một tâm điểm; cú gần hơn toàn cảnh không quá 2–3 người.
- **Tiêu chí chấm:** Mỗi người có dấu phân biệt soi ra được trong clip; không ai đứng chạm vai; không trộn đặc điểm nhân vật (lỗi `BLOCKER` A14).

### Cảnh 10 — Kết cliffhanger (push-in, đóng băng biểu cảm)
```text
Close-up, eye level, fast push-in on the eyes. [CHARACTER 50-80 WORDS] hears news from the phone,
pupils dilate, lips part, eyes fixed on phone screen; one bead of sweat rolls at the temple.
Final frame stops right at the peak of the expression before any reaction. [KEY LIGHT] darkening
at frame edges. Photorealistic, sharp, vertical 9:16, no text, no background music.
```

---

## Mẫu 11 — Multi-shot Timestamp Prompt (Seedance 2.0 / 2.5, chế độ `m2v`, 5–6 giây)

- **MỤC ĐÍCH:** Sinh 2–3 góc máy cắt dứt khoát (`Hard cut`) trong cùng 1 clip 5–6 giây để đạt nhịp dựng phim ngắn dọc (`1,5–2,5s`/cú máy), tăng tương phản cỡ cảnh (Toàn cảnh → Cận mặt → Insert) và tiết kiệm 40–50% credit so với sinh từng shot rời.
- **ĐẦU VÀO:** 2–3 ảnh khung mốc `approved` (mỗi góc chính 1 ảnh, **tháo bỏ ref lệch góc máy**); file thoại `.wav` lip-sync dài **tối thiểu `2.0s`** (nếu ngắn hơn phải đệm khoảng lặng đuôi lên `~2.3s`, giữ nguyên tốc độ `1.00×`).
- **PROMPT ĐẦY ĐỦ:**

```text
0-2s: Wide side-profile shot from {{node:REF_1}}, [CHARACTER 50-80 WORDS] walks left to right,
eyes locked directly toward [TARGET on frame right].
2-4s: Hard cut to tight eye-level close-up from {{node:REF_2}}, [CHARACTER] freezes in shock,
lips parting with accurate lip-sync matching {{res:AUDIO_ID}} (if spoken).
4-6s: Hard cut to ground-level insert shot from {{node:REF_3}}, [KEY PROP] drops onto the cracked
earth between boots, dust kicking up cleanly.
[KEY LIGHT]. Desaturated 35mm cinematic film grain, sharp, vertical 9:16, no text, no background music.
```

- **ĐẦU RA MONG ĐỢI:** Clip 5–6 giây `720p` (`9:16`) có đúng 2–3 cú cắt sạch tại các mốc giây, không kéo chậm kiểu slow-motion, mặt/trang phục/đạo cụ nhất quán xuyên suốt các góc cắt.
- **LỖI THƯỜNG GẶP:**
  1. Nhồi >3 góc trong 5–6 giây → hình chớp loạn, không đủ thời gian nhận diện.
  2. Viết `transitioning smoothly` thay vì `Hard cut to` → model tự morph/biến dạng vật thể thay vì cắt góc.
  3. Gắn audio ngắn `< 2.0s` → Dreamina báo lỗi `Audio duration must be at least 2s`.
  4. Dùng từ nhạy cảm (NSFW/gore) trong cảnh hôn/máu → bị bộ lọc kiểm duyệt chặn; phải dùng mô tả điện ảnh PG-13 hoặc ẩn bằng silhouette/insert.
- **TIÊU CHÍ CHẤM:** Dừng khung tại `1.0s`, `3.0s`, `5.0s` — đủ đúng 3 cỡ cảnh/góc máy khác nhau khớp ảnh ref, không morph nhòe giữa cú cắt, không trôi mặt/đạo cụ, không lệch trục nhìn (`eyeline`).
- **Lưu ý Chương 13:** Ghim khung cuối bám ảnh biểu cảm sốc đã khóa trong thư viện biểu cảm để model có điểm dừng chính xác.
- **Tiêu chí chấm:** Khung cuối dừng đúng đỉnh biểu cảm; thoại và phụ đề cắt trước khi câu hỏi được trả lời.
