---
id: book-ext-01
schema: document
watches:
  paths:
    - "knowledge/watchlist.yaml"
  review_after: 90d
---

# EXT-01 — Cỡ cảnh, góc máy, nhịp cắt và cách đan xen shot

Câu hỏi của chủ dự án: shot sinh ra trông không nghệ thuật, góc quay nhạt, và chưa
quyết được đan xen thế nào — sinh shot lẻ rồi nối hay sinh clip dài để cắt ra.
Hội đồng 3 ghế độc lập viết phần riêng của mình trên cùng chương gốc; phần vượt
bản gốc gắn nhãn `[mở rộng]`.

| Căn cứ chương gốc | Nội dung dùng chung |
|---|---|
| ch13 mục 13.1 | Công thức prompt máy quay bảy thành phần; bộ bốn góc; một clip một chuyển động |
| ch13 mục 13.2 | I2V làm xương sống; thời lượng 5–8 giây cho shot 3–4 giây; chaining; Scene Extension |
| ch13 mục 13.3 | Nhãn take keep/maybe/reject; trần take |
| ch13 mục 13.4 | Cây quyết định bốn tầng; seed cô lập biến |
| ch14 mục 14.1 | Nhịp 2–5 giây; Bảng 14.1; J-cut/L-cut; ba thao tác CapCut |
| ch02 mục 2.1 | Từ vựng cỡ cảnh và góc máy trước AI |
| ch12 mục 12.1–12.2 | Animatic khóa nhịp; ba mốc; nguồn âm thoại GĐ5 |

Ghế tham gia: Đạo diễn hình ảnh (cỡ cảnh + góc máy), Chỉ đạo máy quay (sinh lẻ/sinh dài),
Biên tập viên (nhịp + J/L-cut). Điều phối: tc-orchestrator theo `commands/tc-council.md`.
Bản này đã qua hội đồng tài liệu 8 ghế + judge (vòng 1: exit 3 — đã sửa C1, C5, C7, C8
và các MINOR; vòng 2: thẩm định judge — exit 0).

## Cỡ cảnh và góc máy trên khung dọc

Trên khung dọc 9:16, cỡ cảnh (*shot scale*) và góc máy (*camera angle*) là hai trong ba phần đầu của công thức prompt máy quay bảy thành phần.
Ba phần đầu là lệnh cho người cầm máy.
Chương 2 cung cấp từ vựng cho hai phần này.
Chương 13 biến từ vựng đó thành lệnh prompt.

### Cỡ cảnh: chọn khung theo nhiệm vụ

Chuỗi chuẩn của Chương 2 chạy từ rộng đến hẹp.

| Cỡ cảnh | Khi nào dùng | Trên khung dọc 9:16 | Căn cứ |
|---|---|---|---|
| Toàn cảnh (WS), trọn thân người trở lên | Thiết lập không gian, cần giữ lâu hơn shot khác | Bị nén ngang, giữ cho nhiệm vụ thiết lập | Chương 2, mục 2.1 |
| Trung cảnh (MS), từ thắt lưng trở lên (medium close-up từ ngực) | Ngựa thồ của cảnh đối thoại | Dàn nhân vật theo chiều sâu; cú gần hơn toàn cảnh không quá hai đến ba người | Chương 2, mục 2.1; Chương 13, mục 13.1 |
| Cận (CU), trọn khuôn mặt và vai | Dồn sức nặng vào một khoảnh khắc | Shot chủ lực của thể loại | Chương 2, mục 2.1; Chương 13, mục 13.1 |
| Cận sát (ECU), một phần khuôn mặt | Insert cận một vật để chuyển tải thông tin cốt truyện | Dùng tiết kiệm [mở rộng] | Chương 2, mục 2.1 |

Trên khung dọc, cận mặt là shot chủ lực.
Cận mặt là shot duy nhất áp chuẩn trôi nhận dạng bằng không, vì nó phóng đại mọi lỗi.
Hai shot liên tiếp của cùng nhân vật trong phim của bạn cần đổi cỡ cảnh hoặc đổi góc.

### Góc máy: mỗi góc một màu cảm xúc

Chương 13 chọn góc trong bộ gọn bốn góc.
Bộ gọn này không gồm Dutch angle và POV của Chương 2.
Màu cảm xúc của từng góc do Chương 2 định nghĩa.

- **Ngang mắt**: cảm giác trung lập.
- **Ngước**: nhân vật trông to lớn, quyền lực.
- **Cúi**: nhân vật trông nhỏ bé, yếu thế.
- **Qua vai**: trụ cột cảnh đối thoại, cho cảm giác dựa sát vào cuộc nói chuyện [mở rộng].

Góc máy chỉ khán giả nên cảm thấy gì, không phải trang trí.
Đổi góc giữa hai shot liên tiếp giúp phim AI tránh cảm giác một tấm ảnh được kéo dài.

### Chẩn đoán và quy tắc thực hành

Shot nhạt là triệu chứng của cả chuỗi shot, không chỉ của một clip đơn lẻ [mở rộng].
Bốn tầng lỗi của Chương 13 là ảnh mốc, prompt, model và tham số, cấu trúc cảnh; năm triệu chứng dưới đây tập trung ở tầng prompt và tầng cấu trúc.

1. Mọi shot của bạn dùng chung một cỡ cảnh, chuỗi mất tương phản.
   **Sửa:** luân phiên cỡ cảnh theo chuỗi chuẩn từ rộng đến hẹp.
   **Căn cứ:** Chương 2, mục 2.1 (quy tắc 30 độ; mỗi shot phải cung cấp thông tin mới).

2. Góc ngang mắt xuất hiện ở mọi shot của bạn.
   **Sửa:** chọn góc trong bộ bốn theo màu cảm xúc của beat.
   **Căn cứ:** Chương 2, mục 2.1 (góc máy chỉ cảm xúc); Chương 13, mục 13.1 (bộ gọn bốn góc).

3. Nhiều chuyển động máy cạnh tranh trong một clip.
   **Sửa:** giữ mỗi clip một chuyển động máy, cần cả hai thì sinh hai clip rồi cắt.
   Muốn máy đứng yên thì viết "máy tĩnh" thay vì "không rung", vì model xử lý phủ định bằng cách đi hướng ngược lại.
   **Căn cứ:** Chương 13, mục 13.1 ("mỗi clip một chuyển động"; "push-in và pan trong cùng vài giây cạnh tranh nhau"; quy tắc 3).

4. Ánh sáng không ghi hướng.
   **Sửa:** ghi đúng cụm key light của bối cảnh trong bible kèm hướng trong khung.
   Nhắc lại tông màu và nguồn sáng đó ngay cả khi ảnh mốc đã có, vì quên nhắc là model tự chọn tông khác.
   **Căn cứ:** Chương 13, mục 13.1 ("đúng cụm key light của bối cảnh trong bible, ghi cả hướng"; quy tắc 6).

5. Prompt mô tả khái niệm trừu tượng thay vì cái nhìn thấy được.
   **Sửa:** thay từ cảm xúc bằng chi tiết nhìn thấy được có đầu có cuối.
   Đặt chi tiết quan trọng nhất trong hai mươi đến ba mươi từ đầu.
   Mỗi prompt là một take độc lập với một động tác chính.
   **Căn cứ:** Chương 13, mục 13.1 (nguyên tắc số một; quy tắc 4; "môi mím, nhìn xuống, vai xệ").

Rà đủ bảy thành phần trước khi bấm sinh: cỡ cảnh, góc, chuyển động máy, nhân vật, hành động, ánh sáng, phong cách.
Giao cận mặt cho beat cần đọc biểu cảm.
Đừng biến nó thành luật cứng cho mọi beat cảm xúc.
Kết thúc mỗi clip ở trạng thái hình ảnh rõ ràng, vì khung cuối là nguyên liệu nối cho shot sau.

## Sinh lẻ theo shot list, không sinh dài để cắt

Câu hỏi đặt ra: sinh shot lẻ rồi nối, hay sinh clip dài để cắt ra?
Câu trả lời thẳng: mặc định sinh lẻ theo shot list — một dòng shot list là một clip, sinh clip năm đến tám giây cho shot ba đến bốn giây để có dư biên (mục 13.2).
Clip mười lăm đến ba mươi giây chỉ dành cho chuyển động liên tục thật dài (mục 13.2).
Không sinh một clip dài để cắt ra nhiều shot, vì hai lý do nằm trong cùng một câu của chương: clip càng dài trôi càng tích lũy, và chỉnh trên video đắt hơn nhiều lần chỉnh trên ảnh (mục 13.2).
Mục 13.4 gọi trôi trong clip là giới hạn của model với clip dài, và bậc sửa đầu tiên của nó là rút ngắn, chia shot — không phải sinh dài hơn.
Lỗi có sẵn trong khung đầu thì dừng, không sinh video: sửa ở tầng ảnh rồi sinh lại khung đầu, rẻ hơn nhiều lần sinh clip (mục 13.4).
Footage cần đổi góc, ánh sáng, chi tiết thì Runway Aleph sửa trực tiếp trên video — đắt nhất nhưng giữ nguyên diễn xuất (mục 13.2).
Một clip chỉ một động tác và một chuyển động máy: push-in và pan trong cùng vài giây cạnh tranh nhau, cần cả hai thì sinh hai clip rồi cắt (mục 13.1).
Mỗi prompt là một take độc lập, không viết từ nối thời gian "rồi", "sau đó" — cảnh nhiều nhịp là tách shot, không phải kéo dài clip (mục 13.1).
Quy tắc của đội: mỗi shot chỉ nạp tài sản xuất hiện trong khung; nạp thừa chỉ làm model phân tán (mục 13.2).
Mỗi take sinh lẻ nhận nhãn keep/maybe/reject trong sổ GenerationRun — nhãn maybe phải được quyết trong vòng duyệt của cảnh hiện tại (mục 13.3).
Dư biên đó để bạn cắt ở khung hình đẹp nhất thay vì nhận trọn phần cuối đã bắt đầu trôi [mở rộng].

Kể cả hero scene biến hình cũng không sinh dài: một prompt dài cho cả quá trình chắc chắn làm méo tay và mặt giữa chừng, nên tách ba cú, mỗi cú một biến đổi (mục 13.1).
Trận ẩu đả cũng vậy: ngoại lệ có kiểm soát của Chương 9 là chuỗi shot đơn, mỗi shot một động tác, insert che phần tiếp xúc — không phải một clip dài (mục 13.1).
Trần take cứng sáu đến mười: hỏng quá trần nghĩa là ý niệm của shot có vấn đề, hãy đơn giản hóa nó (mục 13.3).
Hành động liên tục phức tạp hay nhiều người nói cùng khung là tầng cấu trúc: quay về shot list, viết lại bằng shot/reverse-shot, góc qua vai, thoại off-screen, reaction shot (mục 13.4).

Clip dài chỉ được phép như một ngoại lệ có điều kiện: chuyển động liên tục thật dài (mục 13.2).
Diễn giải "liên tục thật dài" sang lối thực thi: một cú quay liên tục không tách được thành shot [mở rộng].
Cổng vào theo mẫu ngoại lệ có kiểm soát của mục 13.1 (cảnh hành động): nghi ngờ tách được thì tách; người phụ trách kịch bản quyết và ghi thẳng vào dòng shot list, không giao cho model tự mở [mở rộng].
Công cụ của ngoại lệ này là Scene Extension của Veo 3.1 — nối dài cảnh trên một phút (mục 13.2).
Cảnh bước chậm hành lang trường là ví dụ chuyển động dài: clip sinh dài hơn beat để có dư biên cắt (mục 13.1).
Kể cả khi mở ngoại lệ, khi gương mặt trôi giữa đoạn dài, đáp án vẫn là cắt thành hai shot và nối khung cuối–khung đầu (mục 13.1).

Xương sống của từng clip lẻ là image-to-video: ảnh quyết định bố cục, chủ thể, ánh sáng, phong cách; prompt chỉ mô tả chuyển động (mục 13.2).
Luật vàng của mục này: dùng I2V thay T2V bất cứ khi nào cần giữ nhân vật; T2V chỉ còn cho cảnh trống, không khí, insert không có nhân vật (mục 13.2).
Ghim hai khung chỉ bảo đảm hai đầu mút là pixel thật; phần giữa không được bảo đảm, vì khống chế khung không phải là khống chế nhân vật (mục 13.2).
I2V giữ khung đầu trong một take, nên chỉ viết chuyển cảnh vào prompt khi chủ đích rời khỏi khung đầu (mục 13.2).

Các clip lẻ gặp nhau ở GĐ7, nhưng cách nối được chương 13 quyết sẵn từ lúc viết prompt.
Chaining: khung cuối của clip này làm khung đầu của clip kế — cách rẻ nhất để cắt liền mạch giữa hai lần sinh (mục 13.2).
Match cut hai khung: khung cuối giữ cùng vị trí đứng và cùng cỡ cảnh với khung đầu, nếu không model sẽ di chuyển người và người sẽ trôi (mục 13.1).
Dừng đúng biểu cảm: buộc khung cuối bám ảnh biểu cảm đã khóa để kết đúng đỉnh cảm xúc — treo bằng hình vẫn mạnh hơn treo bằng tiếng hét (mục 13.1).
Điều kiện để các đường nối sống là quy tắc viết số 7: kết thúc prompt ở trạng thái hình ảnh rõ ràng, vì khung cuối là nguyên liệu nối cho shot sau (mục 13.1).
Chuyển động máy cần lặp lại giữa các shot thì ưu tiên camera control thay vì mô tả chữ, vì qua chữ thì lần nào ra một kiểu khác nhau, không lặp lại được như công cụ (mục 13.2).
Cách các clip gặp nhau ở GĐ7 — thứ tự, thời lượng, đan xen — ở phần nhịp cắt bên dưới.

Bảng quyết định nhanh: sinh lẻ, sinh dài, hay chaining.

| Tình huống | Chọn | Căn cứ |
|---|---|---|
| Shot thường ba đến bốn giây | Sinh lẻ — clip 5–8 giây cho dư biên | ch13.2 — thời lượng I2V |
| Cảnh nhiều nhịp, nhiều động tác | Sinh lẻ — tách nhiều shot; một clip một động tác, một chuyển động | ch13.1 — quy tắc viết số 2 |
| Hai shot cần đường cắt liền mạch | Sinh lẻ rồi chaining — khung cuối làm khung đầu clip sau | ch13.2 — nối chuỗi |
| Chuyển trạng thái chủ đích trong một cú quay | Sinh lẻ dạng match cut hai khung — cùng vị trí đứng, cùng cỡ cảnh | ch13.1 — cảnh chuyển hình |
| Chuyển động liên tục thật dài — một cú quay không tách được [mở rộng], do người phụ trách kịch bản quyết, ghi vào dòng shot list | Sinh dài 15–30 giây; Scene Extension khi cần trên một phút | ch13.2 — ngoại lệ có điều kiện; cổng theo mẫu ngoại lệ ch13.1 |
| Cliffhanger dừng đúng đỉnh biểu cảm | Sinh lẻ — ghim khung cuối bám ảnh biểu cảm đã khóa | ch13.1 — cảnh kết cliffhanger |

Và một cảnh báo trước khi bạn tính chuyện cắt dài ra ngắn: hai lần sinh cùng prompt cho hai kết quả khác nhau là bản chất sinh ngẫu nhiên, không phải lỗi — dùng seed tái lập, giữ nguyên mọi thiết lập, đổi đúng một biến số, kỹ thuật cô lập biến của Chương 11 (mục 13.4).
Sinh lẻ thuận cho kỷ luật đó: shot nào hỏng, bạn sinh lại đúng shot đó, thay vì đốt lại cả đoạn dài và hy vọng phần đã đạt vẫn đúng như cũ [mở rộng].

## Nhịp cắt và đan xen J-cut / L-cut

Dòng thời gian của GĐ7 không quyết định lại nhịp: nó chỉ thực thi animatic đã khóa ở GĐ4 — thứ tự shot, thời lượng mục tiêu từng shot, vị trí hook và cliffhanger (Chương 8).
Quy ước khởi điểm cho khung dọc là hai đến năm giây một shot, trùm lên dải beat ba đến năm giây của các hướng dẫn micro-drama; số đo ASL và phân tích shot độ dài nằm ở Chương 14, mục 14.1.
Nguyên tắc đáng tin hơn con số: mỗi shot phải cung cấp thông tin mới, và nhịp cắt phục vụ beat cảm xúc chứ không ngược lại.
Bài kiểm tra nhanh khi duyệt bản thô: che hình, chỉ nghe thoại — shot nào bỏ đi mà chuyện không thiếu gì thì cắt.
Shot không thoại giữ trong dải đó, trừ insert và reaction shot theo Bảng 14.1 (1–2 giây).

Bảng loại shot và thời lượng khởi điểm lấy nguyên văn từ Bảng 14.1 của Chương 14.

| Loại shot | Thời lượng khởi điểm | Ghi chú |
|---|---|---|
| Cận mặt cảm xúc (close-up) | 3–5 giây | Trụ cột của thể loại; giữ đủ lâu để đọc biểu cảm |
| Trung cảnh thoại (medium shot) | 2–4 giây | Cắt theo nhịp câu thoại |
| Insert — vật chứng | 1–2 giây | Chiếc nhẫn, màn hình điện thoại, tin nhắn |
| Reaction shot | 1–2 giây | Phản ứng gắt; nối J-cut/L-cut với câu thoại |
| Toàn cảnh mở cảnh (wide) | 3–5 giây | Dùng tiết chế trong khung dọc; đủ lâu để đọc bối cảnh |

J-cut và L-cut thuộc họ split edit — kiểu cắt mà âm thanh và hình ảnh đổi tại hai thời điểm khác nhau (Chương 14).
J-cut là khi âm của cảnh sau vang lên trước khi hình cắt sang; L-cut ngược lại: hình đã sang cảnh mới nhưng âm của cảnh cũ còn vang, lời người nói kéo dài qua cú cắt sang gương mặt người nghe.

| Kỹ thuật | Điều gì đi trước | Hình trên timeline | Chỗ dùng điển hình |
|---|---|---|---|
| J-cut | Âm của cảnh sau, trước khi hình cắt sang | Hai clip tạo thành chữ J | Kéo tai người xem sang cảnh kế trước khi mắt chuyển |
| L-cut | Hình cảnh mới đã sang, âm cảnh cũ còn vang | Hai clip tạo thành chữ L | Giữ lời người nói qua cú cắt sang gương mặt người nghe |

Với phim AI, hai kỹ thuật này quan trọng hơn phim thường, vì mỗi clip sinh độc lập: cắt cứng dễ lộ đường ghép — ánh sáng đổi nhẹ, viền khung nhảy — còn âm là sợi keo che đường đó.
Đây cũng là lý do một tập dựng từ clip AI nghe "như dựng người thật": tai được nối liền suốt tập dù hình ghép từ những mảnh rời rạc.
Khi dựng cảnh thoại, bạn cắt theo người nghe, không theo người nói.
Trong phim mẫu thứ năm, tiếng la của tỷ phú bị tra tấn giữ xuyên qua cú cắt sang gương mặt lạnh của kẻ bắt cóc: nỗi sợ nghe thấy trước khi thấy.
Cách viết cảnh Chương 9 — một người một cú quay, cắt qua lại — hội tụ đúng cặp người nói–người nghe trên timeline của GĐ7.
Animatic ở Chương 12 cũng chuẩn bị cùng cặp shot đó: câu thoại dài bị tách thành một cận mặt nói và một cận phản ứng của người nghe.
Reaction shot 1–2 giây trong bảng trên là điểm neo được ghi sẵn: Bảng 14.1 chú thích ngay "nối J-cut/L-cut với câu thoại".

Trong CapCut, bạn đan xen theo trình tự từng bước sau.
(Chú thích: Chương 14 mô tả ba thao tác gốc — tách âm, kéo âm qua khung cú cắt, chuyển âm ngắn vài khung hình; việc sắp thành trình tự từng bước, tách bước nắn hình khỏi bước tách âm và thêm bước kiểm tra J/L là bổ sung của ghế biên tập.)
Âm thoại của clip AI đến từ GĐ5 (native audio hoặc TTS + lip-sync, Chương 12) gắn theo số shot trước khi dựng; bước tách âm chỉ áp khi âm nằm sẵn trong clip.
1. Đặt cặp clip gốc chưa nắn lên timeline theo đúng ID shot của shot list — clip gốc chưa nắn thường dài 5–8 giây trong khi thời lượng chốt chỉ 3–4 giây, phần dư chính là nguyên liệu đan xen.
2. Tách âm khỏi video cho cặp clip đó trước, để đoạn âm giữ nguyên độ dài gốc chưa bị nắn.
3. Nắn hình từng clip về thời lượng đã chốt trong animatic — hoặc split thay vì cắt bỏ, dời phần lửng sang track phụ hoặc giữ làm tham chiếu, không nối tiếp sau cú cắt; phần tràn qua cú cắt là âm đã tách ở bước 2; lệch vài khung hình chấp nhận được, đổi cấu trúc thì không.
4. Kéo đoạn âm của clip trước qua khung hình clip sau để tạo L-cut — hoặc ngược lại, kéo âm của clip sau về trước hình để tạo J-cut.
5. Thêm chuyển âm ngắn vài khung hình để âm không lách nút.
6. Với chuỗi ba clip A – insert – B, kéo âm thoại của A xuyên qua insert tới B, phủ hai cú cắt bằng một đoạn âm [mở rộng].
7. Soi lại timeline: các cặp clip phải tạo đúng hình chữ J hoặc chữ L — bằng chứng rằng âm và hình đã đổi tại hai thời điểm khác nhau.

Ba mốc cấu trúc của một tập đã chốt ở Chương 2 và được khóa vào animatic ở GĐ4.
Hook nằm trọn trong năm giây đầu, cú ngoặt quanh mốc 60% thời lượng, cliffhanger cắt trước khi câu hỏi cuối được trả lời.
Trong một tập 90 giây, ba mốc đó rơi quanh giây 5, giây 54 và cú cắt cuối tập — đây là ba chỗ đan xen cố định.
Hook (0–5 giây): bạn giữ hình hook trọn năm giây và đặt J-cut tại rìa sau của mốc — âm của cảnh kế vang lên trước khi hình rời khung, kéo tai người xem băng qua ranh giới giây thứ năm [mở rộng].
Cú ngoặt (khoảng giây 54): đặt L-cut — câu thoại dồn vào cú ngoặt kéo dài qua cú cắt sang reaction shot của người nghe, đúng quy tắc cắt theo người nghe [mở rộng].
Đó chính là kiểu cú cắt của phim mẫu thứ năm: nỗi sợ nghe thấy trước khi thấy.
Cliffhanger: bạn cắt trước khi câu hỏi cuối được trả lời — tập dừng đúng tại chỗ câu hỏi còn treo.
Đặt L-cut ở cú cắt cuối: hình đã sang khung kết trong khi câu hỏi vẫn vang, không lời đáp [mở rộng].
Ba chỗ đan xen không đổi nhịp đã khóa: thời lượng từng shot vẫn là con số trong cột "thời lượng chốt" — split edit chỉ dời điểm đổi của âm, không dời điểm đổi của cấu trúc [mở rộng].
Nếu phải kéo âm vượt quá nửa thời lượng shot trước cú cắt để nối được hai cảnh, đó là tín hiệu cấu trúc sai — quay về GĐ4 mở lock kèm lý do thay vì nắn trên timeline [mở rộng].

Sau khi đan xong, duyệt đoạn nối bằng cả tai nghe lẫn loa điện thoại — hai thiết bị thật của khán giả.
Chỗ nào âm còn lách nút thì nới chuyển âm thêm vài khung hình; chỗ nào cắt cứng vẫn lộ đường ghép thì thay bằng một cú J/L-cut [mở rộng].

---

Căn cứ tổng hợp: các bảng "Căn cứ" đầu từng phần; số liệu và định nghĩa truy về ch02, ch12, ch13, ch14 trong `book/manuscript/`.
