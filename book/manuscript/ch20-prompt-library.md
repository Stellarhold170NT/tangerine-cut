---
chapter: ch20
title: "Thư viện prompt theo giai đoạn"
source_chapters: [ch20]
anchors: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25]
review_after: 120d
---

# Chương 20. Thư viện prompt theo giai đoạn

Chương này gom các prompt đã dùng rải rác trong sách thành thư viện tra cứu theo biểu mẫu sáu mục; mỗi prompt kèm tiêu chí nghiệm thu đo được và danh sách lỗi thường gặp; cuối chương là bảng khác biệt cú pháp theo model.

## 20.1 Quy tắc vận hành thư viện

Biểu mẫu sáu mục: MỤC ĐÍCH — prompt giải việc gì; ĐẦU VÀO — những gì phải điền; PROMPT ĐẦY ĐỦ — nguyên bản copy-paste, ghi rõ ngôn ngữ; ĐẦU RA MONG ĐỢI — kết quả tốt trông ra sao; LỖI THƯỜNG GẶP — cách hỏng đã ghi nhận; TIÊU CHÍ CHẤM — điều kiện chấp nhận. Quy ước của mục cuối: tiêu chí chấm là tiêu chí nghiệm thu, nghĩa là mỗi điều kiện phải gắn một phép kiểm làm được ngay trên kết quả — đếm, đối chiếu, ngưỡng số — và các điều kiện không được mâu thuẫn nhau; không chấp nhận chữ kiểu "tốt", "hợp lý", "đẹp". Đọc đầu vào là biết thiếu gì, đọc tiêu chí là biết dừng ở đâu.

Placeholder thống nhất: [MÔ TẢ NHÂN VẬT] là đoạn 50–80 từ nguyên văn từ bible nhân vật (Chương 10); [BỐI CẢNH] một dòng mô tả plate; [KEY LIGHT] cụm ánh sáng chuẩn kèm hướng; [KHUNG ĐẦU], [KHUNG CUỐI] ảnh mốc đã approved; [PALETTE] bảng màu 3–5 màu. Thay mô tả khóa bằng lời viết lại là cách rẻ nhất phá nhất quán. Prompt là tài sản dữ liệu: ghi vào bảng PromptVersion theo quy tắc chỉ phụ thêm (Chương 8); đổi prompt của shot locked là mở khóa; quy tắc ba vòng áp cho prompt như cho ảnh.

Ngôn ngữ chia hai lớp: khâu suy luận (phân tích, kịch bản, QC, fallback, quảng cáo) giữ tiếng Việt; khâu sinh hình, video dùng tiếng Anh — nhiều model học chủ yếu từ tiếng Anh và tiếng Trung (khuyến nghị thực hành, chưa kiểm chứng — Chương 13).

## 20.2 GĐ1 — Phân tích tập gốc (Gemini)

Gemini lấy mẫu một khung hình mỗi giây — một tập hai phút tốn 12.000–36.000 token [S1] — nên vùng mỏng dữ liệu nhất là hành động nhanh.

```
MỤC ĐÍCH: biến một tập gốc thành bốn bảng dữ liệu có timecode
ĐẦU VÀO: tệp video (nhánh A — quay màn hình, chỉ để phân tích nội bộ) hoặc kịch bản có quyền (nhánh B — Chương 9)
PROMPT ĐẦY ĐỦ (tiếng Việt):
"Biến tập phim đính kèm thành dữ liệu có cấu trúc; KHÔNG bình luận, KHÔNG sáng tạo. Mọi dòng gắn
mốc mm:ss; chỉ ghi cái thấy hoặc nghe được, không chắc ghi 'KHÔNG RÕ'; không suy diễn; mốc Shots
nối tiếp không hổng. Xuất bốn bảng: STORY BEATS (nhịp, chức năng, cảm xúc, cú treo); SCENES (địa
điểm, nhân vật, thay đổi điều gì, vào–rời); SHOTS (cỡ, góc, chuyển động máy, hành động, hướng
nhìn); DIALOGUE (người nói, nguyên văn, số từ, chính diện). Cuối bài, tổng bốn con số số dòng;
bảng nào lệch tổng thì ghi vào mục BẤT NHẤT QUÁN."
ĐẦU RA MONG ĐỢI: bốn bảng gắn timecode + mục BẤT NHẤT QUÁN; chuẩn hóa JSON/CSV
LỖI THƯỜNG GẶP: bịa thoại ở đoạn hành động nhanh — vùng 1 khung hình/giây mỏng nhất [S1]; timecode
hổng ở chuyển cảnh gắt; hai lần chạy hai kết quả
TIÊU CHÍ CHẤM: rà 5 dòng ngẫu nhiên mỗi bảng đối chiếu trực tiếp với tập gốc — sai bất kỳ trường
nào thì sửa dòng, sai quá một dòng thì chạy lại; số dòng mỗi bảng khớp tổng báo cáo ở cuối; khi
nạp kho lần đầu, chạy hai lần độc lập — chênh quá một dòng mỗi bảng thì chạy lần thứ ba và rà
thủ công
```

Nhánh A dùng được ở khâu này vì nó chỉ đọc, không sinh: bản phân tích là dữ liệu nội bộ, không bao giờ thành asset. Nhưng rủi ro nằm ở con đường, không ở mục đích — điều khoản dịch vụ của NetShort cấp phép chỉ cho mục đích cá nhân phi thương mại (§5.1), cấm phái sinh và công khai (§11.2), cấm kiếm tiền từ việc sử dụng dịch vụ (§9.2), và tải xuống không tạo ra quyền sở hữu nào (§6.2). Vì vậy sách khuyến nghị mặc định nhánh B, nguồn có quyền (Chương 7, 9).

## 20.3 GĐ2 — Dựng kịch bản mới (ChatGPT)

Prompt kịch bản chỉ ăn một loại đầu vào: bản đặc tả chức năng đã lọc pháp lý (Chương 9). Thoại tối đa 20 từ một câu, tập 180–360 từ thoại bám chuẩn định dạng dọc [S2]; cú treo cắt trước đáp án [S3].

```
MỤC ĐÍCH: viết kịch bản tập mới từ bản đặc tả chức năng, không tiếp xúc tác phẩm gốc
ĐẦU VÀO: bảng chức năng tình tiết; bảng trope trắng; hồ sơ thế giới mới đã đổi đủ năm trục
PROMPT ĐẦY ĐỦ (tiếng Việt):
"Viết tập mới từ bảng đặc tả bên dưới — chuyển thể chức năng, không sao chép. QUY TẮC SẢN XUẤT
AI: mỗi câu thoại tối đa 20 từ, không dùng câu chữ nguyên mẫu; kết bằng cú treo cắt ngay trước
khi câu hỏi được trả lời; mỗi cảnh tối đa hai nhân vật nói chính diện, người thứ ba chỉ
off-screen; KHÔNG tự sinh cảnh đông người; KHÔNG tự sinh hành động mạnh — viết thay bằng gợi ý
trước, phản ứng, hậu quả tĩnh; CHỈ khi bảng đặc tả có dòng nhãn 'ngoại lệ hành động' thì xử theo
mô-típ có kiểm soát của Chương 9 — chuỗi shot đơn, mỗi shot một động tác, một nhân vật rõ nét,
góc xa đến trung, insert che phần tiếp xúc; mỗi cảnh ghi dòng 'dàn cảnh an toàn AI': ai chính
diện, ai qua vai, ai ngoài khung. Xuất: [CẢNH — địa điểm, trong/ngoài, giờ] → shot ghi cỡ, góc →
thoại gắn mã shot; bảng kiểm cuối: móc câu, cú treo, số cảnh đông người (bằng 0), số cảnh hành
động mạnh không qua nhãn ngoại lệ (bằng 0), không trùng chi tiết đặc trưng."
ĐẦU RA MONG ĐỢI: kịch bản 2–4 cảnh, 1,5–3 phút, 180–360 từ thoại, mỗi câu thoại tối đa 20 từ [S2]
LỖI THƯỜNG GẶP: model hỏi ngược "phim gốc là gì" — trả lời: chỉ có bảng đặc tả; thoại vượt 20 từ;
tái dùng chi tiết ký của tác phẩm gốc
TIÊU CHÍ CHẤM: ba cái bẫy đếm bằng 0 — cảnh đông người, hành động mạnh không qua nhãn ngoại lệ,
chi tiết đặc trưng trùng; mỗi dòng bảng chức năng có đúng một cảnh đáp ứng (đối chiếu từng dòng);
mỗi câu thoại đếm không quá 20 từ; cú treo nằm ở cảnh cuối và cắt trước khi câu hỏi được trả
lời [S3]
```

## 20.4 GĐ3 — Ba prompt tầng ảnh (bước 3a)

Tầng ảnh là tầng rẻ nhất — Nano Banana Pro 0,134 USD mỗi ảnh bản 1K/2K, Seedream 4.0 phẳng 0,03 USD mỗi ảnh, tại thời điểm tháng 11/2026 [S5][S6] — nhưng quyết định chất lượng mọi shot sau.

### 20.4.1 Character sheet

```
MỤC ĐÍCH: sinh sheet ba góc của một nhân vật trên nền xám, làm gốc cho mọi ảnh sau
ĐẦU VÀO: mô tả chuẩn 50–80 từ từ bible và một chi tiết neo
PROMPT ĐẦY ĐỦ (tiếng Anh — bản tiếng Anh ổn định hơn qua các lô):
"Character sheet, three frames side by side on a neutral gray background, same person: left frame
close-up portrait; middle frame full-body front view, head NOT cropped; right frame back view.
Character: [PASTE 50-80 WORD DESCRIPTION]. Hair, outfit and signature detail identical across all
three frames. Realistic photograph, sharp, even studio lighting, vertical 9:16, no text."
ĐẦU RA MONG ĐỢI: ba khung cùng một người, khung giữa không mất đầu; nền xám — màu khác dễ bị sao
vào cảnh
LỖI THƯỜNG GẶP: "gương mặt thứ hai" lọt vào khung phụ; chi tiết neo trôi ở khung lưng; nhồi chín ô
nhiều góc làm chi tiết mặt vỡ
TIÊU CHÍ CHẤM: soi từng khung ở mức phóng 100%: cả ba khung cùng một người; chi tiết neo xuất hiện
đúng ở cả ba góc; bàn tay trong khung đủ năm ngón; ba mốc hay trôi — chân tóc, quai hàm, tai —
không lệch giữa các khung [S4]; đạt hết thì cắt khung, nạp kho; hỏng một phép kiểm nào thì sinh
lại cả sheet từ prompt gốc, không vá lẻ
```

### 20.4.2 Location plate

```
MỤC ĐÍCH: sinh ảnh bối cảnh chuẩn không người, chốt trước hướng nắng, bảng màu, đạo cụ
ĐẦU VÀO: mô tả bối cảnh từ bible
PROMPT ĐẦY ĐỦ (tiếng Anh):
"Photorealistic cinematic still: [SPACE], late afternoon, sunlight slanting from the left of
frame. Dominant palette: [3-5 NAMED COLORS]. [FURNITURE AND PROPS WITH POSITIONS]. No people,
vertical 9:16, sharp detail, no text."
ĐẦU RA MONG ĐỢI: một plate mỗi bối cảnh; cùng phòng hai thời điểm thì làm hai plate riêng
LỖI THƯỜNG GẶP: quên hướng nắng — các shot chọn hướng khác nhau; bảng màu viết chung chung ("ấm
áp") không tái sinh được — phải gọi tên màu; đạo cụ ký không có vị trí nên đổi chỗ
TIÊU CHÍ CHẤM: đặt khung đầu cạnh plate, soi ba phép khớp — hướng sáng, tông màu, vị trí đạo cụ;
không có người trong khung; chiều ngắn ảnh tối thiểu 1.024 pixel, khuyến nghị 2K cho khung đầu
1080p
```

### 20.4.3 Sửa ảnh theo lệnh

```
MỤC ĐÍCH: sửa ảnh có kiểm soát — đổi trang phục, biểu cảm, đạo cụ — từ bản anchor đã khóa
ĐẦU VÀO: ảnh anchor bản locked và đúng MỘT thay đổi
PROMPT ĐẦY ĐỦ (tiếng Anh — một lệnh một thay đổi):
"Edit: replace the character's white shirt with a dark gray wool coat over the black tee. Only
change the outfit; keep the face, hairstyle, body, pose, lighting and background exactly the same.
Realistic photograph, sharp, no text."
Biến thể biểu cảm: "Edit: change the expression to suppressed fear — widened eyes, pressed lips,
slightly raised shoulders. Only change the face region; keep everything else identical."
LỖI THƯỜNG GẶP: lệnh ghép nhiều thay đổi mời model sáng tác; sửa chồng nhiều lớp làm sai số tích
tụ ở gương mặt; quên cụm ràng buộc "keep ... exactly the same"
TIÊU CHÍ CHẤM: đặt cạnh anchor, soi ba vùng dễ trôi — gương mặt, bàn tay, đạo cụ ký — phải bằng
anchor; chỉ vùng được lệnh thay đổi mới khác; khác ở vùng khác thì take hỏng, quay về anchor; tối
đa ba vòng sửa, quá thì sinh lại sheet
```

## 20.5 GĐ5 — Quyết định fallback khẩu hình

Khi một shot lip-sync dưới ngưỡng 18/25 của rubric tiếng Việt (Chương 12), chọn cấp fallback là quyết định có thang — và thang thì ghi được thành prompt. Model chỉ gợi ý; người quyết là đạo diễn AI.

```
MỤC ĐÍCH: đề xuất đúng một cấp fallback khi điểm lip-sync dưới ngưỡng, theo thang tám cấp
ĐẦU VÀO: điểm rubric năm tiêu chí của shot; loại shot; lỗi gốc ở hình hay audio
PROMPT ĐẦY ĐỦ (tiếng Việt — ChatGPT hoặc Gemini):
"Đề xuất đúng MỘT cấp fallback theo thang tăng chi phí: 1 đổi take; 2 đổi cỡ cảnh; 3 thoại off-screen;
4 reaction shot; 5 voice-over nội tâm; 6 che miệng; 7 viết lại thoại; 8 sinh lại shot. QUY TẮC:
tổng điểm từ 18/25 trở lên là đạt — không cần fallback; 14–17 đề xuất cấp thấp nhất có thể đạt,
hoặc chạy lại công cụ với tham số khác; dưới 14 đi lên theo cây tám cấp từ cấp 1, dừng ở cấp đầu
tiên chấm lại đạt từ 18/25, không nhảy cóc; lỗi thanh điệu hoặc đọc lúng túng là lỗi TTS — LUÔN
trả về GĐ5 làm lại bản ghi giọng, không cấp hình nào cứu được; shot là cận cao trào thì loại cấp 2.
Trình bày: cấp, lý do một câu, việc cần cập nhật (Defect, animatic, AudioTake)."
ĐẦU RA MONG ĐỢI: một cấp duy nhất kèm lý do và danh sách cập nhật
LỖI THƯỜNG GẶP: quên quy tắc "lỗi TTS phải quay về GĐ5 làm lại bản ghi giọng"; gợi ý viết thoại
mà không ghi PromptVersion
TIÊU CHÍ CHẤM: đáp án gồm đúng một cấp, một câu lý do và danh sách cập nhật; quyết định cuối thuộc
con người; mỗi lần leo cấp ghi một dòng Defect; sau xử lý chấm lại rubric — đạt từ 18/25 mới đóng
Defect
```

## 20.6 GĐ6 — Mười prompt shot theo loại cảnh

Công thức bảy thành phần — cỡ cảnh, góc, chuyển động máy, nhân vật, hành động, ánh sáng, phong cách — là xương sống của mọi prompt shot [S13], với ba quy tắc: chỉ mô tả cái nhìn thấy được; một clip một động tác và một chuyển động máy; viết "static camera" thay vì phủ định "no shake", vì model xử lý phủ định theo hướng ngược lại [S8][S10][S11]. Sáu mục áp dụng cho cả mười cảnh; phần chung nằm ở khối mẫu.

```
MẪU CHUNG — SHOT ĐƠN
Kỹ thuật chủ lực: image-to-video với ảnh khung đầu approved.
"[SHOT SIZE], [ANGLE], [CAMERA MOVE]. [CHARACTER 50-80 WORDS VERBATIM] [ONE ACTION with visible
start and end, spatial direction included]. [SETTING, one line from the plate]. [KEY LIGHT with
direction]. Photorealistic, sharp, vertical 9:16, no text, no background music."
LỖI CHUNG: thay mô tả khóa bằng lời viết lại; từ nối "then" khiến model gộp beat.
TIÊU CHÍ CHUNG: trả lời được năm câu hỏi của Chương 13 — khớp dòng shot list; qua checklist năm
loại nhất quán của Chương 11; không artifact và không chữ lạ tự sinh; khớp plate; đúng beat cảm
xuất — rồi nhãn keep/maybe/reject vào GenerationRun.
```

```
CẢNH 1 — SOI GƯƠNG (tình huống lột xác)
"Medium close-up, slow push-in toward a bathroom mirror. [CHARACTER] studies their reflection,
swallows, lips muttering; the reflection matches exactly — same angle, outfit, lighting."
LỖI: phản chiếu thành người thứ hai. TIÊU CHÍ: dừng khung — phản chiếu khớp gương mặt thật về
hướng nhìn, trang phục, ánh sáng; khác một chi tiết là take hỏng.
```

```
CẢNH 2 — ĐỐI THOẠI ĐÔI (shot/reverse-shot)
"Over-the-shoulder from [CHARACTER A], static camera. [CHARACTER B 50-80 WORDS] stands left of
frame, speaking with suppressed anger toward A's blurred shoulder."
LỖI: hai người cùng nói chính diện. TIÊU CHÍ: đặt hai shot cạnh nhau — mắt nhân vật giữ đúng một
phía khung theo trục 180; cú ngược trục (nhìn sang trái thay vì phải) là take hỏng.
```

```
CẢNH 3 — ĐI BỘ THEO SAU (tracking)
"Full shot, eye level, tracking: camera follows behind the character at walking speed.
[CHARACTER] walks down a school hallway, shoulders slumped, eyes on the floor."
LỖI: gương mặt trôi giữa clip dài — cắt hai shot, nối bằng khung cuối–khung đầu [S16].
TIÊU CHÍ: mặt ổn định trọn beat 3–5 giây.
```

```
CẢNH 4 — CHUYỂN HÌNH (hai khung first/last, tình huống lột xác)
Hai khung là ảnh mốc hai trạng thái, cùng vị trí, cùng cỡ cảnh.
"Medium close-up, static camera, the character steps through a band of harsh sunlight; stepping
out of it, outfit, hair and lighting shift to the second state; one continuous take, no cuts."
LỖI: khung cuối khác vị trí đứng hoặc cỡ cảnh. TIÊU CHÍ: khung đầu khớp [KHUNG ĐẦU] và khung cuối
khớp [KHUNG CUỐI] về vị trí đứng, cỡ cảnh; chỉ một take liền, không cắt xen; biến đổi chỉ diễn ra
trong dải ánh sáng [S16].
```

```
CẢNH 5 — BIẾN HÌNH (chuỗi ba shot, cảnh giả tưởng)
"Shot 1 — Close-up, slight low angle, static: [CHARACTER] draws a deep breath, eyes shifting to
amber under moonlight. Shot 2 — Extreme close-up of one eye: the pupil contracts. Shot 3 — Wide
shot, high angle, static: the silhouette hunches against the moonlit ground."
LỖI: gộp cả chuỗi vào một prompt dài làm méo mặt và tay. TIÊU CHÍ: mỗi shot của chuỗi khớp mô tả
của nó; hero scene — dừng sau ba vòng, chưa đạt thì đổi thiết kế cảnh (Chương 9, 13).
```

```
CẢNH 6 — HỒI TƯỞNG (palette riêng, cảnh ký ức học đường)
"Medium close-up, eye level, static. [CHARACTER younger version — white school uniform, hair
loose] stands under a tree, smiling, wind stirring hair. Soft morning light, washed-out amber
tint — the flashback line's own palette."
LỖI: dùng chung palette tuyến hiện tại. TIÊU CHÍ: khuôn mặt giữ chuẩn trôi nhận dạng (Chương 13);
khác biệt so với tuyến hiện tại chỉ nằm ở trang phục và bảng màu — soi lại: dáng người, đạo cụ
không đổi.
```

```
CẢNH 7 — CẬN MẶT KHÓC (shot chủ lực của thể loại)
"Close-up, eye level, very slow push-in on the eyes. [CHARACTER] crying suppressed: jaw clenched,
a tear rolling down the right cheek, rapid blinking; eyes bright, reflecting the [KEY LIGHT]."
LỖI: giọt nước mắt đổi bên giữa các take. TIÊU CHÍ: chuẩn trôi nhận dạng bằng không; giọt nước
mắt nằm đúng một bên trong mọi take dùng của shot.
```

```
CẢNH 8 — HÀNH ĐỘNG (chuỗi ba shot có insert — ngoại lệ hành động mạnh theo Chương 9)
"Shot 1 — Medium shot, static: [A] swings a slap toward the left of frame. Shot 2 — Insert ECU:
A's hand sweeps across [B]'s cheek, B's head snaps right. Shot 3 — Close-up: [B] with a red
cheek, glaring up in fury. All static, plausible physics."
LỖI: một clip chứa trọn cú tát — tay méo. TIÊU CHÍ: phần tiếp xúc thật bị insert che; mỗi shot
đúng một động tác, một nhân vật rõ nét — đủ điều kiện ngoại lệ có kiểm soát của Chương 9; tay
không méo ở khung dừng.
```

```
CẢNH 9 — NHÓM (dàn theo chiều sâu)
"Wide shot, eye level, static. Six hockey players in black jerseys form a half circle around
[LEAD], staged in depth, no two shoulder to shoulder. Each has one clear marker — [JERSEY NUMBER,
HEIGHT, HAIR]. All look at the lead for two to three seconds."
LỖI: trộn đặc điểm giữa các người — lỗi BLOCKER A14 (Chương 15). TIÊU CHÍ: mỗi người một dấu phân
biệt ghi trong prompt và soi ra được trong clip; không ai đứng chạm vai ai; A14 không xuất hiện.
```

```
CẢNH 10 — KẾT CLIFFHANGER (push-in, đóng băng biểu cảm)
"Close-up, eye level, fast push-in on the eyes. [CHARACTER] hears news from the phone, pupils
dilate, lips part, head lifting toward frame right; one bead of sweat rolls at the temple. Final
frame stops at the peak of the expression."
LỖI: biểu cảm vuột qua đỉnh. TIÊU CHÍ: khung cuối dừng đúng đỉnh biểu cảm; thoại và phụ đề trong
clip không trả lời câu hỏi — cắt trước khi câu hỏi được trả lời [S3].
```

## 20.7 GĐ8 — QC review tự động

QC ba cổng phát hành của Chương 15 — kỹ thuật, kinh doanh–thẩm mỹ, quyền và tuân thủ — do người ký; lượt sàng đầu của Cổng 1 chạy được bằng model thị giác–ngôn ngữ — model sàng lọc, người xác nhận, mọi dòng BLOCKER phải có người kiểm lại. Đừng lẫn với "QC ba lớp" của studio hoạt hình (Chương 2): đó là review nội bộ trong một khâu, còn ba cổng phát hành là ba cửa ải nối tiếp trước khi ra mắt. Quy ước "mô hình lệch với người dưới 20% số dòng" là quy ước nội bộ, tinh chỉnh theo pilot (Chương 16).

```
MỤC ĐÍCH: sàng lọc trước một bản dựng theo bốn nhóm lỗi của Cổng 1, xuất defect nháp có timecode
ĐẦU VÀO: bản dựng; shot list; danh mục nhóm lỗi A/B/C/D rút gọn từ Chương 15
PROMPT ĐẦY ĐỦ (tiếng Việt — Gemini):
"Xem bản dựng đính kèm, so với shot list. Tìm lỗi theo bốn nhóm: (A) nhân vật — mặt khớp anchor
không, tóc/trang phục đổi giữa hai shot, hướng nhìn đảo; (B) bối cảnh — khớp plate, trục 180,
hướng và cường độ sáng; (C) hình ảnh — tay đủ ngón, chữ lạ tự sinh, flicker, biến dạng; (D) âm
thanh — khẩu hình lệch, thanh điệu tiếng Việt sai, clipping, nhạc đè thoại. Mỗi lỗi một dòng gồm
mã nhóm, mốc mm:ss, mô tả cái thấy được, mức đề xuất BLOCKER/MAJOR/MINOR; không chắc ghi 'KHÔNG
RÕ'; KHÔNG chấm hook, nhịp hay cảm xúc — đó là việc của người. Đầu ra: bảng lỗi xếp theo mốc."
ĐẦU RA MONG ĐỢI: bảng defect nháp nạp vào bảng Defect trạng thái open; người duyệt xác nhận hoặc
xóa — model không đóng lỗi
LỖI THƯỜNG GẶP: bịa mốc thời gian — rà lại từng mốc trước khi nạp; bỏ sót lỗi tay ở khung nhanh
TIÊU CHÍ CHẤM: chạy trên bản xuất mã hóa cuối, không chạy trên timeline [S23]; mọi dòng BLOCKER
có người xác nhận; không dòng nào do model tự đóng
```

## 20.8 Tên phim và mô tả trang phim

Đặt tên và viết mô tả nằm ngoài pipeline nhưng quyết định độ hút trang phim. Quy ước thể loại: tiêu đề 6–12 từ nêu xung đột và cược ngay trong tên, kiểu "They Mocked the Hidden Heir and Paid the Price". Về pháp lý (Chương 7): tên phim nói chung không thuộc vùng bảo hộ bản quyền, nhưng khoảng cách với tên gốc là bằng chứng thiện chí trong hồ sơ *clean-room* — hồ sơ này chứng minh nỗ lực độc lập, không mua sự vô tội, đúng giới hạn đã nêu ở Chương 7.

```
MỤC ĐÍCH: sinh và tự kiểm tên phim cùng mô tả trang phim, cách biệt an toàn với nguyên mẫu
ĐẦU VÀO: bảng chức năng tình tiết; trope khóa; ràng buộc chính sách kênh phát; không nạp tên gốc
khi chạy nhánh C (Chương 9)
PROMPT ĐẦY ĐỦ (tiếng Việt — yêu cầu tên và mô tả xuất bằng tiếng Anh):
"Từ đặc tả chức năng bên dưới, đề xuất 10 tên phim, tên và mô tả viết bằng tiếng Anh, theo quy
ước thể loại: 6–12 từ, cược nêu ngay trong tên, một danh từ xung đột cụ thể, ngầm hứa một bước
đảo ngược. Mỗi tên kèm mô tả trang phim 25–35 từ: dòng một nêu hook và cược, dòng hai khêu cú
treo đầu mà không tiết lộ cú ngoặt giữa truyện. RULES: nếu có tên tham chiếu, không dùng lại từ
nào; không từ nhạy cảm; không tên thương hiệu, không người thật. Sau đó tự chấm từng ứng viên:
(1) hook tự hiểu; (2) hứa được trả lời trong ba tập; (3) an toàn chính sách; (4) cách biệt với
tên tham chiếu; (5) không spoiler cú ngoặt."
ĐẦU RA MONG ĐỢI: bảng 10 ứng viên có cột tự chấm; đội chọn 2–3 tên, thử nội bộ rồi chốt
LỖI THƯỜNG GẶP: sao cấu trúc câu của tên gốc; mô tả spoiler cú ngoặt; từ khóa quá chung
TIÊU CHÍ CHẤM: đọc tên, trả lời được trong một câu "phim này hứa gì"; lời hứa trả lời trong ba
tập đầu; ứng viên vào vòng thử phải đạt cả năm cột tự chấm; đối chiếu với tên gốc theo ba phép
so — không trùng từ khóa đặc trưng, không trùng cấu trúc câu, không trùng cặp xung đột–cược
```

## 20.9 Kịch bản biến thể quảng cáo

Chương 17 chốt kỷ luật quảng cáo: mỗi phim là một thư viện quảng cáo, sáu đến mười biến thể hook, mỗi biến thể khác đúng một yếu tố trong ba giây đầu, dựng từ cảnh có sẵn [S21][S22].

```
MỤC ĐÍCH: sinh tám kịch bản biến thể quảng cáo từ cảnh đã quay, mỗi bản đổi đúng một yếu tố trong
ba giây đầu
ĐẦU VÀO: shot list các shot nhãn keep của tập 1–3; thumb-stop của biến thể cũ nếu có
PROMPT ĐẦY ĐỦ (tiếng Việt — ChatGPT):
"Từ danh sách cảnh sẵn có bên dưới, viết 8 kịch bản quảng cáo 15 giây, dựng CHỈ từ các cảnh đã
có. Cấu trúc mỗi bản: 0–3 giây hook gồm một câu thoại HOẶC một khung hình HOẶC một dòng phụ đề —
giữa các bản chỉ khác nhau đúng MỘT yếu tố này; 3–10 giây leo thang; 10–15 giây treo bằng một câu
hỏi chưa trả lời. QUY TẮC: ghi rõ mỗi bản đổi yếu tố nào; hook phải hiểu được khi tắt tiếng; cấm
giật gân giả — không hứa điều phim không trả lời; mỗi bản kèm 'cảnh dùng' (mã shot), 'phụ đề mở
màn' tối đa 10 từ, từ ngữ an toàn chính sách quảng cáo."
ĐẦU RA MONG ĐỢI: bảng 8 biến thể có cột yếu tố thay đổi, cảnh dùng, phụ đề mở màn
LỖI THƯỜNG GẶP: tám bản khác nhau ở mọi thứ trừ ba giây đầu; hook giật gân giả — bắt bằng cặp
thumb-stop–hold [S21]; model gợi ý cảnh chưa tồn tại
TIÊU CHÍ CHẤM: mỗi biến thể khác đúng một yếu tố; chỉ đọc kết quả sau khi mỗi bản đạt tối thiểu
2.000 hiển thị — ngưỡng đọc tối thiểu theo kỷ luật của Chương 17 [S21]; quyết định tăng hay tắt
theo cost per first purchase và ROAS ngày 7 [S22]
```

## 20.10 Biến thể prompt theo từng model

Một bản prompt chuẩn không chạy như nhau trên mọi công cụ; phần lớn lỗi "model ngu" là lỗi cú pháp chưa đổi. Bảng sau gom các khác biệt đã xác minh, ngày kiểm chứng 29/11/2026.

| Công cụ | Khác biệt cú pháp chính | Chuyển từ bản chuẩn |
| --- | --- | --- |
| Gemini (phân tích, QC) | Hỏi theo mốc mm:ss; giữ tiếng Việt; chống bịa bằng quy tắc trong prompt [S1] | Thêm mục BẤT NHẤT QUÁN |
| ChatGPT (kịch bản, quyết định, quảng cáo) | Mạnh với đầu mục in hoa, bảng kiểm cuối bài, đầu ra dạng bảng | Thêm dòng "XUẤT THEO BẢNG" |
| Nano Banana (ảnh, sửa ảnh) | Sửa ảnh hội thoại nhiều lượt — gõ tiếp lệnh, đừng viết lại; luôn kèm "keep ... exactly the same"; gắn SynthID [S7] | Tách chuỗi sửa thành nhiều lượt |
| Seedream 4.0 (ảnh) | Ưu tiên tiếng Anh; cố định seed, denoise dưới 0,6; lỗi sinh không tính tiền [S6] | Dán mô tả nguyên văn; ghi seed vào GenerationRun |
| Midjourney (ảnh, dự phòng) | Câu ngắn; tham chiếu qua --oref, một ảnh mỗi prompt, trọng số mặc định 100 [S14] | Chỉ dùng làm đường dự phòng |
| Kling 3.0/4.0 (video) | Khai báo vai trò tài sản — "@Image1 giữ bố cục, @Image2 giữ gương mặt" — tới 15 tài sản, 10 keyframe; native audio không có tiếng Việt: 3.0 nói Trung/Anh/Nhật/Hàn/Tây Ban Nha, 4.0 (ra mắt 15/10/2026) thêm Bồ Đào Nha, Đức, Pháp, Hindi [S8][S25] | Thêm dòng vai trò khi nạp đa ảnh; gắn giọng vào element [S9] |
| Runway (video) | Câu tự nhiên "máy quay làm gì khi chủ thể làm gì"; phủ định xử lý ngược — viết "static camera" [S10][S11] | Bỏ nhồi từ khóa; một động tác, một chuyển động |
| Veo 3.1 (video) | Ingredients ba ảnh tham chiếu; first/last frame; thoại native cùng clip; bản Lite chỉ tạo clip 4, 6 hoặc 8 giây ở 720p [S15] | Viết thoại nguyên văn khi dùng native audio |
| Seedance 2.0 (video) | Native audio đồng bộ bật mặc định (tắt được); đa tham chiếu tới 9 ảnh, cộng 3 video và 3 audio [S24] | Đặt ảnh tham chiếu trước khi sinh; tắt native audio khi đi đường TTS |
| Luma (video) | Chu trình 5–10-1: biến thể rẻ để khám phá, cấu hình đắt cho bản cuối [S12] | Thử ở bản Fast, take chốt mới lên 1080p |

Hai ghi chú khép bảng. Lip-sync không nhận prompt chữ: Kling tính khoảng một credit mỗi giây — con số hiện chỉ xác nhận qua tài liệu API đối tác, chưa thấy công bố trực tiếp trên trang chính thức [S17]; Hedra nhận một đến bốn track audio [S18] — phần "prompt" của khâu này nằm ở chất lượng TTS; ElevenLabs hỗ trợ tiếng Việt trên Eleven v3, v4, v4 Turbo, Flash v2.5 và Turbo v2.5, không có trên Multilingual v2 [S19][S20]. Chênh giá với sinh video có thể giải thích bằng cơ chế: lip-sync không sinh clip mới mà chỉ tái tạo vùng miệng trên clip đã có (Chương 12), nên tại thời điểm tháng 11/2026 nó tốn khoảng một credit mỗi giây — con số chỉ dựa vào tài liệu API đối tác [S17] — trong khi sinh video cùng nền tảng tốn 6–12 credit mỗi giây cho Kling 3.0 tùy độ phân giải và có tiếng hay không, 10–15 cho 4.0 [S8][S25]. Bảng sẽ lỗi thời: đổi model thì chạy thử một shot kiểm chứng.

Chương 21 gom checklist và biểu mẫu của sách thành bộ in được — QC một trang, QC 60 điểm, go/no-go, bằng chứng pháp lý — để ba người dùng chung một trang giấy.

### Tóm tắt chương

Chương 20 chuyển toàn bộ prompt của sách thành một thư viện theo biểu mẫu sáu mục, biến mỗi lần gọi AI thành đơn vị công việc có tiêu chí nghiệm thu đo được. Khâu suy luận dùng tiếng Việt, khâu sinh hình và video dùng tiếng Anh, mọi prompt gắn phiên bản theo quy tắc chỉ phụ thêm. Mười prompt shot cùng tầng ảnh, kịch bản, fallback và QC phủ các khâu gọi model của pipeline — GĐ1, GĐ2, GĐ3a, GĐ5, GĐ6 và GĐ8; các bước còn lại (3b, GĐ4, GĐ7, GĐ9) vận hành bằng checklist và biểu mẫu của Chương 11, 12, 14 và 15 thay vì prompt. Hai prompt ngoài pipeline nối sản xuất với doanh thu. Bảng cú pháp theo model nhắc phần lớn lỗi nằm ở bản prompt chưa chuyển cú pháp. Prompt hết ba vòng sửa mà chưa đạt thì vấn đề nằm ở thiết kế cảnh — quay về Chương 9, đừng đốt thêm tín dụng.

### Nguồn chương

[S1] Google AI for Developers — Gemini API: Video Understanding — https://ai.google.dev/gemini-api/docs/video-understanding (ngày truy cập 29/11/2026)
[S2] SceneMixer — Vertical Short Drama Script Format — https://scenemixer.com/guides/vertical-short-drama-script-format (ngày truy cập 29/11/2026)
[S3] Screenweaver — Short Drama Episode Structure: Hook, Turn, Cliffhanger — https://www.screenweaver.ai/blog/short-drama-episode-structure (ngày truy cập 29/11/2026)
[S4] Reddit r/aifilmmaking — Character consistency lessons from a 12-minute film — https://www.reddit.com/r/aifilmmaking/comments/1w484j8/what_i_learned_about_character_consistency_while/ (ngày truy cập 29/11/2026)
[S5] Google Cloud — Model Garden Pricing — https://cloud.google.com/model-garden/pricing (ngày truy cập 29/11/2026)
[S6] Sider — Seedream 4.0 consistent characters playbook — https://sider.ai/blog/ai-tools/how-to-use-seedream-4-0-for-consistent-characters-a-step-by-step-playbook/ (ngày truy cập 29/11/2026)
[S7] Google AI for Developers — Nano Banana image generation — https://ai.google.dev/gemini-api/docs/image-generation (ngày truy cập 29/11/2026)
[S8] Kling AI — Kling 4.0 User Guide — https://kling.ai/quickstart/kling-4-model-user-guide (ngày truy cập 29/11/2026)
[S9] Kling AI — Element Library 3.0 User Guide — https://kling.ai/quickstart/klingai-element-library-3-user-guide (ngày truy cập 29/11/2026)
[S10] Runway Help Center — Image to Video Prompting Guide — https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide (ngày truy cập 29/11/2026)
[S11] Runway Help Center — Gen-4 Video Prompting Guide — https://help.runwayml.com/hc/en-us/articles/39789879462419-Gen-4-Video-Prompting-Guide (ngày truy cập 29/11/2026)
[S12] Luma Labs — How to Write AI Video Prompts — https://lumalabs.ai/news/write-ai-video-prompts (ngày truy cập 29/11/2026)
[S13] Prompt Architects — The Anatomy of a Video Prompt in Seven Parts — https://prompt-architects.com/blog/205-the-anatomy-of-a-video-prompt-seven-parts (ngày truy cập 29/11/2026)
[S14] Midjourney Docs — Omni Reference — https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference (ngày truy cập 29/11/2026)
[S15] Google Developers Blog — Introducing Veo 3.1 — https://developers.googleblog.com/en/introducing-veo-3-1-and-new-creative-capabilities-in-the-gemini-api/ (ngày truy cập 29/11/2026)
[S16] Mage.space Docs — First and Last Frames — https://docs.mage.space/features/first-and-last-frames (ngày truy cập 29/11/2026)
[S17] Kling AI — AI Lip Sync Guide — https://kling.ai/quickstart/ai-lip-sync-guide (ngày truy cập 28/11/2026)
[S18] Hedra — Character-3 model page — https://www.hedra.com/models/video/hedra/character-3 (ngày truy cập 29/11/2026)
[S19] ElevenLabs Docs — Text to Speech — https://elevenlabs.io/docs/overview/capabilities/text-to-speech (ngày truy cập 28/11/2026)
[S20] Ranthis — ElevenLabs Vietnamese — https://ranthis.com/articles/elevenlabs-vietnamese (ngày truy cập 28/11/2026)
[S21] Spark UGC — Hook Rate Benchmarks 2026 — https://www.sparkugc.com/resources/hook-rate-benchmarks-2026 (ngày truy cập 29/11/2026)
[S22] DeepClick — 短剧App投放2026 — https://deepclick.com/zh-CN/resources/blog/short-drama-app-advertising/ (ngày truy cập 29/11/2026)
[S23] Cinema Marketplace — The AI Filmmaking Workflow — https://cinemamarketplace.com/learn/ai-filmmaking-workflow (ngày truy cập 29/11/2026)
[S24] Kie AI Docs — Seedance 2.0 (schema API: native audio bật mặc định; đa tham chiếu tới 9 ảnh, 3 video, 3 audio) — https://docs.kie.ai/market/bytedance/seedance-2 (ngày truy cập 29/11/2026)
[S25] Kling AI — Kling 3.0 Video Model User Guide (bảng giá và ngôn ngữ native audio 3.0) — https://kling.ai/quickstart/klingai-video-3-model-user-guide (ngày truy cập 29/11/2026)
