---
chapter: ch13
title: "GĐ6: Sinh shot — xưởng quay của bạn"
source_chapters: [ch13]
anchors: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28]
review_after: 120d
---

# Chương 13. GĐ6: Sinh shot — xưởng quay của bạn

Ảnh mốc đã khóa qua bước 3b của GĐ3 (Chương 10–11), phiên bản nhân vật đã chốt (Chương 11), animatic và thoại đã khóa (Chương 12) — đến đây, ở giai đoạn thứ sáu trong chín giai đoạn của pipeline (Chương 8), tín dụng của đội mới được phép chảy vào model video. GĐ6 là khâu đắt nhất: mỗi lần bấm sinh là trả tiền thật. Chương này trao bốn công cụ: công thức prompt máy quay bảy thành phần kèm mười prompt mẫu; image-to-video làm xương sống với khung đầu–khung cuối và camera control; ngân sách thử, tiêu chí chấp nhận, generate log; và cây quyết định khi AI sinh sai — chẩn đoán đúng tầng trước khi đốt lần sinh tiếp theo.

## 13.1 Công thức prompt máy quay

Một prompt video là lệnh chỉ đạo cho một đoàn phim ảo: người cầm máy, diễn viên, tổ đèn nhận lệnh qua cùng một đoạn văn. Nguyên tắc số một của tài liệu chính thức: mô tả cái nhìn thấy được, không mô tả khái niệm trừu tượng — thay "cảm giác đắt tiền" bằng chi tiết cụ thể, và chỉ giữ hai câu phủ định thật cần: không có chữ, không có nhạc nền [S1]. Runway khuyên viết câu văn tự nhiên thay vì nhồi từ khóa [S2]. Không nhà cung cấp ép thứ tự, nhưng mọi công thức công bố hội tụ về một bộ phận: chủ thể, hành động, bối cảnh, máy quay, ánh sáng, phong cách [S3].

Từ đó, cuốn sách dùng bản bảy thành phần: cỡ cảnh, cộng góc, cộng chuyển động máy, cộng nhân vật, cộng hành động, cộng ánh sáng, cộng phong cách — ba phần đầu là lệnh cho người cầm máy, hai phần giữa cho diễn viên, hai phần cuối cho tổ đèn. Cỡ cảnh đã học ở Chương 2; trên khung dọc, cận mặt là shot chủ lực [S4]. Góc máy chọn trong bộ gọn: ngang mắt, ngước, cúi, qua vai. Chuyển động máy: mỗi clip một chuyển động — push-in và pan trong cùng vài giây cạnh tranh nhau; cần cả hai thì sinh hai clip rồi cắt [S5]. Phần nhân vật: dán nguyên văn đoạn mô tả 50–80 từ đã khóa trong bible, vì chi tiết cố định lặp lại qua các shot là thứ giữ nhận dạng [S3][S6]. Hành động: một động tác chính có đầu có cuối, tránh từ nối thời gian "rồi", "sau đó" — mỗi prompt là một take độc lập [S7]. Ánh sáng: đúng cụm key light của bối cảnh trong bible, ghi cả hướng. Phần phong cách là cụm cố định lặp nguyên văn như một chữ ký: "ảnh chụp thực tế sắc nét, khung dọc 9:16, không có chữ".

Bảy quy tắc viết, rút từ tài liệu chính thức và kinh nghiệm cộng đồng:

1. Chỉ viết cái nhìn thấy được: "buồn bã" thay bằng "môi mím, nhìn xuống, vai xệ" [S1][S8].
2. Một động tác, một chuyển động máy mỗi clip; cảnh nhiều nhịp tách thành nhiều shot [S5][S7].
3. Viết "máy tĩnh" thay vì "không rung", vì model xử lý phủ định bằng cách đi hướng ngược lại [S9]; hai câu phủ định chuẩn: không có chữ, không có nhạc nền [S1].
4. Đặt chi tiết quan trọng nhất trong hai mươi đến ba mươi từ đầu [S5].
5. Gắn hướng không gian vào mọi thứ liên quan đến trục — "nhìn sang trái khung", "người A đứng sau người B" — tín hiệu model không tự có [S8].
6. Nhắc lại tông màu và key light ngay cả khi ảnh mốc đã có: model "tin chữ", quên nhắc là model tự chọn tông khác (kinh nghiệm thực tế).
7. Viết đúng beat ba đến năm giây của animatic, kết thúc ở trạng thái hình ảnh rõ ràng, vì khung cuối là nguyên liệu nối cho shot sau (mục 13.2) [S8].

Các prompt mẫu dùng bốn chỗ điền: [MÔ TẢ NHÂN VẬT] là đoạn 50–80 từ nguyên văn từ bible; [BỐI CẢNH] là mô tả plate — ảnh nền tĩnh của bối cảnh đã sinh ở Chương 10; [KEY LIGHT] là cụm ánh sáng chuẩn của bối cảnh; [KHUNG ĐẦU] và [KHUNG CUỐI] là ảnh mốc đã approved. Bản dưới trình bày tiếng Việt cho dễ đọc; chạy thật thì dịch nguyên khối sang tiếng Anh — nhiều model học chủ yếu từ tiếng Anh và tiếng Trung (khuyến nghị thực hành, chưa kiểm chứng).

**Cảnh soi gương** — khung mở đầu của một nhân vật trước khi lột xác:

```
Cận trung cảnh (MCU), góc ngang mắt, máy tĩnh kèm đẩy chậm rất nhẹ vào gương. [MÔ TẢ NHÂN VẬT]
đứng trước gương phòng tắm, nhìn vào phản chiếu của chính mình, nuốt nước bọt, môi mấp máy
như đang tự nhủ. Phản chiếu trong gương giống hệt nhân vật: cùng góc, cùng trang phục, cùng
ánh sáng. [BỐI CẢNH: nhà vệ sinh căn hộ cũ, gạch trắng xám]. [KEY LIGHT: đèn trần lạnh, đều].
Ảnh chụp thực tế sắc nét, khung dọc 9:16, không có chữ, không nhạc nền.
```

Phản chiếu do model tự dựng thường thành "người thứ hai": hãy sinh trước ảnh mốc có phản chiếu đúng để dùng làm khung đầu (kinh nghiệm cộng đồng).

**Cảnh đối thoại đôi** — mỗi cú quay một người nói, kiểu shot/reverse-shot của Chương 9; dùng hai nhân vật Bình và Dũng của cảnh "Quầy số 7" — cảnh ví dụ của Bảng 9.3, tập một của một phim kịch tính đô thị mẫu:

```
Cú quay qua vai Bình, góc ngang mắt, máy tĩnh. [MÔ TẢ NHÂN VẬT DŨNG] đứng bên trái khung, nhìn
về bên phải khung về phía vai của Bình, nói với biểu cảm giận dữ nén lại; gáy và vai Bình mờ
ở góc dưới khung. [BỐI CẢNH: quầy xe điện, biển "Quầy 7", tông nâu be]. [KEY LIGHT: đèn trần
trắng, đều]. Ảnh chụp thực tế sắc nét, khung dọc 9:16, không có chữ.
```

Cú ngược lật vị trí: Bình bên phải khung, nhìn sang trái — trục 180 độ được trồng vào prompt; mỗi cú quay một người nói (Chương 12).

**Cảnh bước chậm hành lang trường** — chuyển động dài cho tuyến nhân vật ở giai đoạn đầu:

```
Toàn cảnh (FS), góc ngang mắt, tracking: máy đi theo sau lưng nhân vật với tốc độ bước chân.
[MÔ TẢ NHÂN VẬT] bước chậm đều dọc hành lang trường học, vai hơi gù, mắt nhìn xuống sàn;
vài học sinh mờ ở hai bên hành lang đi ngược chiều. [BỐI CẢNH: hành lang trường, tường vàng
nhạt, dãy tủ phía phải]. [KEY LIGHT: nắng chiều xiên từ cửa sổ bên phải khung, ấm]. Ảnh chụp
thực tế sắc nét, chuyển động máy chậm và đều, khung dọc 9:16, không có chữ.
```

Gương mặt trôi giữa đoạn dài thì cắt thành hai shot, nối bằng khung cuối–khung đầu (mục 13.2); clip sinh dài hơn beat để có dư biên cắt.

**Cảnh chuyển hình** — cảnh lột xác làm bằng hai khung:

```
[I2V hai khung] Khung đầu: [KHUNG ĐẦU — ảnh mốc nhân vật cũ, tóc bết, áo rộng, ánh sáng lạnh].
Khung cuối: [KHUNG CUỐI — ảnh mốc glow-up, cùng nhân vật, cùng vị trí đứng, ánh sáng vàng ấm].
Prompt: Cận trung cảnh, máy tĩnh, nhân vật bước qua vùng nắng chói đi từ trái sang phải khung;
khi bước ra khỏi vùng sáng, trang phục, tóc và ánh sáng chuyển sang trạng thái thứ hai; chuyển
tiếp mượt trong một cú quay liên tục, không có cắt cảnh.
```

Biến thể của *match cut* (Chương 2): hai khung là pixel thật, model chỉ đi đường nối. Khung cuối phải giữ cùng vị trí đứng và cỡ cảnh với khung đầu, nếu không model sẽ di chuyển người và người sẽ trôi.

**Cảnh biến hình alpha** — trong thể loại giả tưởng, tách thành chuỗi ba shot nhỏ:

```
Shot 1 — Cận mặt (CU), góc ngước nhẹ, máy tĩnh: [MÔ TẢ NHÂN VẬT] hít vào sâu, gân cổ nổi,
ánh mắt chuyển sắc vàng hổ phách dưới ánh trăng xanh lạnh.
Shot 2 — Cận cực (ECU) một mắt: đồng tử co lại, sắc vàng lan từ đồng tử ra vành mắt.
Shot 3 — Toàn cảnh (WS), góc cúi, máy tĩnh: bóng [NHÂN VẬT] khom lưng run lên giữa nền trăng,
bóng đổ dài về phía camera. Ảnh chụp thực tế, khung dọc 9:16, không có chữ.
```

Một prompt dài cho cả quá trình biến hình chắc chắn làm méo tay và mặt giữa chừng; tách ba cú, mỗi cú một biến đổi. Đây là một cảnh chủ lực (*hero scene* — cảnh khó nhất quyết định chất lượng cả phim, định nghĩa ở Chương 8), sẽ đối chiếu với pilot thật ở Chương 16; ngân sách theo cảnh (mục 13.3).

**Cảnh hồi tưởng** — tuyến quá khứ của một phim trinh thám–tâm lý:

```
Cận trung cảnh, góc ngang mắt, máy tĩnh. [MÔ TẢ NHÂN VẬT ở phiên bản tuổi trẻ — đồng phục
trắng, tóc buông] đứng dưới gốc cây, mỉm cười như vừa nghe tin vui, gió lay nhẹ tóc.
[BỐI CẢNH: sân trường quá khứ, gốc cây, dãy bàn đá]. Ánh sáng: nắng mai dịu, hơi ngược,
tông màu nhạt ám vàng — bảng màu riêng của tuyến hồi tưởng [PALETTE FLASHBACK], ấm hơn và
sáng hơn tuyến hiện tại. Ảnh chụp thực tế, viền khung hơi mờ, khung dọc 9:16, không có chữ.
```

Hồi tưởng là bối cảnh độc lập trong bible: palette, key light, plate riêng; nhận dạng vẫn khóa, chỉ trang phục và bảng màu đổi (Chương 11).

**Cảnh cận mặt khóc** — shot chủ lực của thể loại:

```
Cận mặt (CU), góc ngang mắt, máy tĩnh kèm đẩy chậm rất nhẹ vào mắt. [MÔ TẢ NHÂN VẬT] đang bật
khóc nén: hàm cắn chặt, nước mắt lăn qua gò má phải, chớp mắt liên tục, ngực phập phồng; mắt
vẫn sáng, phản chiếu nguồn [KEY LIGHT]. Ánh sáng: [KEY LIGHT] mềm, không đổ bóng gắt lên mặt.
Ảnh chụp thực tế sắc nét, khung dọc 9:16, không có chữ, không nhạc nền.
```

Cận mặt phóng đại mọi lỗi nên đây là shot duy nhất áp chuẩn trôi nhận dạng bằng không; có thoại thì hình đổi là khẩu hình phải chạy lại (Chương 12).

**Cảnh hành động** — cú tát trong cảnh kịch tính đô thị:

```
Shot 1 — Trung cảnh (MS), góc cúi nhẹ, máy tĩnh: [NHÂN VẬT A] vung tay tát sang trái khung.
Shot 2 — Insert cận (ECU): bàn tay A quét ngang má [NHÂN VẬT B], đầu B văng sang phải, vài
giọt nước bắn ra.
Shot 3 — Cận mặt (CU), góc ngước: [NHÂN VẬT B] má đỏ, mắt ngước lên đầy căm hờn.
Cả ba shot máy tĩnh, động tác nhanh, đúng vật lý. Ảnh chụp thực tế, khung dọc 9:16, không chữ.
```

Chương 9 đặt quy tắc mặc định cấm hành động mạnh, nhưng mở kèm một ngoại lệ có kiểm soát — do người phụ trách kịch bản quyết, ghi thẳng vào dòng shot list, không giao cho model tự mở. Ngoại lệ chỉ áp khi hội đủ điều kiện: mỗi shot đúng một động tác đơn giản; mỗi shot chỉ một nhân vật rõ nét, không shot nào chứa hai người chạm nhau trọn khung; góc xa đến trung, ưu tiên insert che phần tiếp xúc; chấp nhận ngân sách reshoot cao hơn — gấp rưỡi đến gấp đôi theo Chương 9; và theo kỷ luật sản xuất, chỉ thử ở cảnh chủ lực, nơi ngân sách theo cảnh của Chương 8 gánh nổi chi phí reshoot, chưa từng mở cho shot thường. Cú tát trên đi đúng ngoại lệ đó: ba shot, mỗi shot một động tác, phần tiếp xúc thật bị insert che — vì trận ẩu đả nguyên vẹn vẫn là điểm yếu chung của ngành [S10]. Insert che phần tiếp xúc giữa hai người là mẹo rẻ của dựng phim truyền thống.

**Cảnh nhóm** — sáu cầu thủ hockey vây nhân vật chính trong một cảnh đối đầu:

```
Toàn cảnh (WS), góc ngang mắt, máy tĩnh. Sáu Alpha cầu thủ hockey áo đen đứng thành vòng
bán nguyệt quanh [NHÂN VẬT CHÍNH], dàn theo chiều sâu: người gần khung to
hơn người xa, không ai đứng ngang hàng cạnh nhau. Mỗi người có một dấu phân biệt rõ:
[SỐ ÁO, CHIỀU CAO, KIỂU TÓC] — ví dụ "Alpha số 9 cao nhất, tóc cạo ngắn". Tất cả nhìn về
nhân vật chính, không ai nói. [KEY LIGHT]. Giữ hai đến ba giây. Ảnh chụp thực tế, khung
dọc 9:16, không có chữ.
```

Chương 9 cấm cảnh đông người ở tầng kịch bản, nhưng mở sẵn một khe: đám đông chỉ ở medium shot trở lên, không cần nói. Shot này đi đúng khe đó — không ai nói, không ai giao tiếp chéo với nhau, mọi ánh nhìn đổ về một tâm điểm duy nhất — nên khung chỉ phải giữ nhận dạng của một người; sáu người còn lại chỉ cần dấu phân biệt, chưa phải nhận dạng khóa (Chương 11). Dù vậy, sinh thẳng khung nhiều người vẫn là rủi ro hỏng cao — gương mặt dư, tay thừa, trôi nhận dạng — nên đội sản xuất chỉ mở dạng này như một ngoại lệ có kiểm soát, do người phụ trách kịch bản quyết và ghi vào dòng shot list, với ba điều kiện: chấp nhận ngân sách reshoot cao hơn — gấp rưỡi đến gấp đôi theo Chương 9; cú gần hơn toàn cảnh không chứa quá hai đến ba nhân vật, muốn đông hơn thì tách shot; và chỉ thử ở cảnh chủ lực trước khi cho vào shot thường. Cú rộng giữ ngắn vì drift khó thấy ở xa; cú gần tách theo nhân vật với dấu phân biệt mạnh (Chương 11); dàn theo chiều sâu là bắt buộc trong khung dọc.

**Cảnh kết cliffhanger** — cú treo "Quầy số 7", đúng shot SH10 trong bảng shot list ví dụ của Chương 9:

```
Cận mặt (CU), góc ngang mắt, push-in nhanh dồn dập vào mắt. [MÔ TẢ NHÂN VẬT DŨNG] nghe tin từ
điện thoại, đồng tử giãn ra, môi hé, ánh mắt vẫn dán vào màn hình điện thoại; một giọt mồ hôi lăn
tại thái dương. Khung cuối dừng đúng lúc biểu cảm đạt đỉnh, trước mọi phản ứng. [KEY LIGHT]
tối dần ở mép khung. Ảnh chụp thực tế, khung dọc 9:16, không có chữ, không nhạc nền.
```

Ba giây cuối quyết trước khi viết ngược về (Chương 2); buộc khung cuối bám ảnh biểu cảm sốc đã khóa (Chương 10) để model có điểm đến chính xác — treo bằng hình vẫn mạnh hơn treo bằng tiếng hét.

## 13.2 Image-to-video làm xương sống

Xương sống của GĐ6 là image-to-video, vì lý do của Chương 11: model không có trí nhớ giữa hai lần gọi, mọi thứ nó phải tự tưởng tượng là mọi thứ sẽ trôi. Trong I2V, ảnh quyết định bố cục, chủ thể, ánh sáng, phong cách; prompt chỉ mô tả chuyển động — cấu trúc của Runway gọn trong công thức "máy quay [làm gì] khi chủ thể [làm gì]" [S11]. Cộng đồng gọi đây là luật vàng: dùng I2V thay T2V bất cứ khi nào cần giữ nhân vật [S12]; T2V chỉ còn cho cảnh trống, không khí, insert không có nhân vật.

Tham chiếu đa ảnh là tầng ràng buộc cao hơn, mỗi nền tảng một mức tại thời điểm tháng 11/2026 — bảng so sánh đầy đủ đã có ở Chương 6. Điểm mới đáng chú ý: Kling 4.0 nhận tối đa mười lăm tài sản, cộng mười khung hình chính (*keyframe*) trong một cảnh [S13]; Veo 3.1 có Ingredients với ba ảnh, kèm Scene Extension nối dài cảnh trên một phút [S14]. Kling 4.0 còn yêu cầu khai báo vai trò từng tài sản ngay trong prompt — "@Image1 giữ bố cục, @Image2 giữ gương mặt" — vì không khai báo thì model tự đoán công dụng [S1]. Quy tắc vận hành: mỗi shot chỉ nạp tài sản xuất hiện trong khung; nạp thừa chỉ làm model phân tán.

Khung đầu–khung cuối (*first/last frame*) là ràng buộc cứng gần nhất các nhà cung cấp công bố, vì hai đầu mút là pixel thật; Veo 3.1, Kling, Seedance, Wan đều hỗ trợ [S13][S14]. Ba công dụng: chuyển cảnh chủ đích (cú chuyển hình lột xác), dừng đúng biểu cảm (cliffhanger, mọi shot cần kết ở trạng thái chính xác), và nối chuỗi (*chaining*) — khung cuối của clip này làm khung đầu của clip kế, cách rẻ nhất để cắt liền mạch giữa hai lần sinh [S15]. Hai giới hạn phải thuộc lòng: ghim hai khung cùng một người không bảo đảm gương mặt ở giữa vẫn đúng — khống chế khung không phải là khống chế nhân vật [S15]; và I2V giữ khung đầu trong một take, nên chỉ viết chuyển cảnh vào prompt khi chủ đích rời khỏi khung đầu [S16].

Camera control — dolly, pan, orbit, push-in (Chương 6) — vào thực thi ở tầng này: ưu tiên công cụ điều khiển riêng thay vì mô tả chữ, vì chuyển động qua công cụ lặp lại được, qua chữ thì lần nào một kiểu. Các keyframe của Kling 4.0 trở thành mốc buộc model đi qua [S13]; footage cần đổi góc, ánh sáng, chi tiết thì Runway Aleph sửa trực tiếp trên video [S10] — đắt nhất nhưng giữ nguyên diễn xuất. Thời lượng: sinh clip năm đến tám giây cho shot ba đến bốn giây để có dư biên; clip mười lăm đến ba mươi giây chỉ cho chuyển động liên tục thật dài, vì clip càng dài trôi càng tích lũy, và chỉnh trên video đắt hơn nhiều lần chỉnh trên ảnh [S6].

## 13.3 Quy tắc reshoot: ngân sách thử, tiêu chí chấp nhận, generate log

Reshoot — sinh lại một shot — là tỷ lệ tất yếu, và Chương 8 đã đặt nó thành lớp ngân sách có quy tắc. Con số thực hiện gồm ba mức. Kế hoạch: hệ số thử bằng ba, đã dùng để tính chi phí ở Chương 6. Thực hiện: sinh bốn đến sáu take rồi dừng, chọn giữa các take như chọn ảnh trong bảng liên tiếp — rẻ hơn mô tả một take "tốt hơn" trong đầu; trần cứng sáu đến mười take, hỏng quá trần nghĩa là ý niệm của shot có vấn đề, hãy đơn giản hóa nó [S17]. Cảnh chủ lực: ngân sách theo cảnh, dừng sau ba vòng không đạt ngưỡng thì đổi phương án — đổi ảnh mốc, đổi prompt, hoặc thay cảnh — điều kiện đã chốt ở phần dự phòng reshoot của Chương 8, sẽ đối chiếu với pilot thật ở Chương 16.

Take nào được chấp nhận? Tiêu chí là năm câu hỏi trả lời bằng mắt, theo thứ tự loại bỏ:

1. Khớp dòng shot list: đúng cỡ cảnh, góc, chuyển động, hướng nhìn, thời lượng chốt ở GĐ4.
2. Qua checklist năm loại nhất quán của Chương 11; cận mặt có thoại thì trôi nhận dạng là mức chặn.
3. Không artifact — khối pixel lỗi, tay thừa, vật mờ ảo — và không chữ lạ tự sinh.
4. Khớp plate về hướng sáng, tông màu, vị trí đạo cụ.
5. Đúng beat cảm xúc của animatic — câu duy nhất thuộc quyền chấm của đạo diễn AI.

Mỗi take nhận một nhãn trong sổ GenerationRun: keep (vào dựng), maybe (vá được — mục 13.4), reject. Không có nhãn "gần đúng" kéo dài: take maybe phải được quyết trong vòng duyệt của cảnh hiện tại, trước khi cả cảnh chuyển sang dựng, không mang sang cảnh khác.

Kỷ luật này có giá. Một tập ba phút khoảng bốn mươi shot, hệ số thử ba, mỗi take lấy tròn năm giây, ra khoảng sáu trăm giây phải sinh. Tính bằng credit theo bảng giá chính thức của Kling 3.0 tại thời điểm tháng 11/2026: 720p không tiếng 6 credit/giây, có tiếng 9; 1080p không tiếng 8, có tiếng 12; Voice Control cộng thêm 2 credit/giây [S18]. Sáu trăm giây ở 1080p không tiếng là khoảng 4.800 credit — quy theo giá hiệu dụng của gói Pro (32,56 USD cho 3.000 credit, ghi nhận tại thời điểm tháng 11/2026 [S28]) là khoảng 52 USD; cùng khối lượng trên Seedance 1.0 Pro 720p qua Cloudflare Workers AI, 0,0243 USD/giây tại thời điểm tháng 11/2026, tốn khoảng 15 USD [S19] — ước tính, chưa kể take hỏng quá trần. Cần tách bạch hai bảng giá: các mức trên thuộc Kling 3.0; Kling 4.0 ra mắt 15/10/2026 tính riêng — 10 credit/giây ở 720p và 15 ở 1080p, luôn kèm âm thanh [S27]. Một cảnh chủ lực chạm trần mười take là năm mươi giây sinh, tức khoảng 400 credit (khoảng 4 USD theo giá gói Pro) cho riêng shot đó: điều kiện dừng quan trọng hơn sự kiên trì. Đòn tiết kiệm lớn nhất là thứ tự sinh theo chu trình 5–10–1 của Luma: nhiều biến thể rẻ để khám phá, tinh chỉnh hướng mạnh nhất, cấu hình đắt chỉ cho bản cuối [S5] — thử ở độ phân giải thấp hoặc bản Fast, take chốt mới lên 1080p (khuyến nghị thực hành).

Mọi lần sinh, kể cả take hỏng, ghi một dòng vào bảng GenerationRun của sổ cái (mục 8.3): ID run gắn số shot, số cảnh và ID nhân vật; phiên bản prompt trỏ về PromptVersion; tệp ảnh đầu vào; model và phiên bản trỏ về ModelSnapshot; seed; tham số; chi phí tín dụng; tệp kết quả; thời điểm; nhãn keep/maybe/reject kèm một dòng lý do. Người duyệt và nhận xét duyệt ký ở bảng Review — GenerationRun chỉ ghi kết quả, không ghi cảm đoán. Tâm lý của các hướng dẫn sản xuất gói trong một câu: "version everything, delete nothing" — bản render hỏng tài liệu hóa model hiểu sai gì, đôi khi thành insert dùng được [S20]. Generate log là điều kiện sống của mục 13.4: không log, mọi chẩn đoán chỉ là phán đoán.

## 13.4 Recovery workflow khi sinh sai

Khi một clip hỏng, phản xạ nguy hiểm nhất là bấm sinh lại: cùng đầu vào cho cùng kết quả sai — trả tiền mua lại đúng lỗi cũ. Nguyên tắc của mục này: shot hỏng luôn hỏng ở một trong bốn tầng — ảnh mốc, prompt, model và tham số, cấu trúc cảnh — chi phí sửa tăng dần: tầng ảnh tính bằng cent, tầng prompt tính bằng phút, tầng model tính bằng credit, tầng cấu trúc tính bằng việc quay về Chương 9 dựng lại shot list. Cây quyết định đi từ tầng rẻ lên tầng đắt:

1. Lỗi có sẵn trong khung đầu chưa? Đặt khung đầu cạnh bộ ảnh chuẩn (*anchor*) của Chương 11 và plate của Chương 10, chạy checklist năm loại nhất quán (Chương 11). Nếu có — dừng, không sinh video: sửa tầng ảnh (Chương 10) rồi sinh lại khung đầu, rẻ hơn nhiều lần sinh clip.
2. Khung đầu đúng nhưng trôi trong clip — giới hạn của model với clip dài, không phải lỗi của bạn. Theo thứ tự: rút ngắn, chia shot; giảm chuyển động; sinh lại khung đầu từ thư viện biểu cảm. Hình đổi thì khẩu hình phải chạy lại (Chương 12) — shot cận mặt có thoại hỏng là trả hai lần [S21].
3. Hành động sai, chuyển động kỳ. Sửa prompt trước: một động tác, hướng rõ, viết "máy tĩnh". Vẫn hỏng thì đổi model mạnh chuyển động — Hailuo 2.3 được ghi nhận cải thiện đúng hai điểm đó, giá clip thấp, không audio, chỉ bản 02 có khung kết [S22]; trận ẩu, ngã vẫn là điểm yếu chung của ngành [S10].
4. Hai lần sinh cùng prompt cho hai kết quả khác nhau là bản chất sinh ngẫu nhiên, không phải lỗi. Dùng seed tái lập, giữ nguyên mọi thiết lập, đổi đúng một biến số — kỹ thuật cô lập biến của Chương 11 [S23].
5. Sau ba vòng, hoặc lỗi không thể sinh nổi — nhiều người nói cùng khung, hành động liên tục phức tạp — lỗi nằm ở tầng cấu trúc: quay về shot list viết lại cảnh bằng shot/reverse-shot, góc qua vai, thoại off-screen, reaction shot của Chương 9.

Bảng 13.1. Chẩn đoán nhanh: triệu chứng, tầng nghi ngờ, hành động đầu tiên

| Triệu chứng trên clip | Tầng nghi ngờ đầu tiên | Hành động đầu tiên |
|---|---|---|
| Gương mặt đổi giữa các shot của cùng cảnh | Prompt: mô tả không nguyên văn, thiếu tham chiếu | Soi phiên bản prompt; nạp element/ảnh tham chiếu đúng nhân vật |
| Gương mặt trôi dần ngay trong một clip | Model: clip dài, chuyển động nhiều | Rút ngắn, chia shot; sinh lại khung đầu từ thư viện biểu cảm |
| Bàn tay sai ở giữa clip | Model | Đổi insert che tay, hoặc sinh khung đầu đã có tay đúng |
| Hành động sai, dư động tác | Prompt | Rút còn một động tác; bỏ từ nối "rồi, sau đó" |
| Camera bay lơ lửng, lắc ngoài chủ đích | Prompt | Viết "máy tĩnh"; hoặc chuyển sang camera control |
| Tông màu, hướng sáng lệch plate | Ảnh mốc | So khung đầu với plate; sửa ở tầng ảnh |
| Vật lý sai (nước chảy ngược, đổ ngược) | Model | Đổi model mạnh chuyển động; tách beat nhỏ hơn |
| Không sinh nổi sau ba vòng | Cấu trúc cảnh | Quay về Chương 9 viết lại cảnh |

Trước khi đốt credit cho lần sinh mới, đi qua bậc vá — thang mở rộng từ ba con đường vá của Chương 11: face-swap cục bộ cho khung trôi nhẹ, dùng ảnh anchor làm tham chiếu [S24]; restyle giữ diễn xuất nhưng nhuộm lại hoặc thay nhân vật bằng Wan2.2 Animate, xử lý theo đoạn 77 khung [S25]; đổi chi tiết trên footage bằng Runway Aleph [S10]; diễn xuất model không diễn nổi thì quay webcam người thật rồi chuyển sang nhân vật bằng Act-Two, 30 giây mỗi lần [S26]. Vá chỉ sửa hình thức: take sai từ beat cảm xúc thì vá là đổ thêm tiền vào lỗi.

Khi nào bỏ shot và viết lại cảnh? Ba dấu hiệu, trúng một là dừng. Hết ngân sách vòng — ba vòng của cảnh chủ lực hay trần take của shot thường, không ngoại lệ. Lỗi nằm ở chính thiết kế — cảnh đòi thứ model không làm được. Tính tiền — tổng chi phí các vòng sửa vượt chi phí viết lại cảnh cộng sinh lại từ đầu. Viết lại không phải thất bại: cảnh thắng được là cảnh được thiết kế cho model, và thiết kế lại luôn rẻ hơn chữa. Các take keep đi thẳng vào timeline; chương sau — Chương 14 — là nơi chúng gặp nhau theo đúng nhịp animatic đã chốt.

### Tóm tắt chương

GĐ6 biến từng dòng shot list thành clip và là khâu đắt nhất của pipeline, nên kỷ luật ở đây được đo bằng tiền. Công thức prompt bảy thành phần — cỡ cảnh, góc, chuyển động, nhân vật, hành động, ánh sáng, phong cách — chỉ vận hành khi mọi thành phần mô tả cái nhìn thấy được, một clip một động tác một chuyển động máy, phần nhân vật là bản mô tả khóa dán nguyên văn; hành động mạnh chỉ mở theo ngoại lệ có kiểm soát của Chương 9 — chuỗi shot đơn, một nhân vật, góc xa đến trung, insert che, chỉ thử ở cảnh chủ lực; cảnh đông người cũng chỉ mở theo ngoại lệ đó — cú rộng, không ai nói, một nhân vật chính duy nhất, ngân sách reshoot cao. Image-to-video làm xương sống vì thay phần tưởng tượng của model bằng pixel thật; tham chiếu đa ảnh, khung đầu–khung cuối và camera control xếp thành thang ràng buộc tăng dần. Ngân sách thử có ba mức — hệ số kế hoạch ba, bốn đến sáu take rồi dừng với trần sáu đến mười, ba vòng cho cảnh chủ lực — và mỗi take sống hoặc chết theo năm tiêu chí, ghi dòng vào GenerationRun. Khi clip hỏng, chẩn đoán bốn tầng — ảnh mốc, prompt, model, cấu trúc cảnh — đi từ rẻ đến đắt, với các bậc vá face-swap, restyle, Aleph, Act-Two xen giữa. Ba dấu hiệu bỏ shot — hết vòng, lỗi thiết kế, tiền sửa vượt tiền viết lại — biến viết lại cảnh thành quyết định kỹ thuật thay vì thua cuộc.

### Nguồn chương

[S1] Kling — Kling 4.0 User Guide — https://kling.ai/quickstart/kling-4-model-user-guide (ngày truy cập 29/11/2026)
[S2] Runway Help Center — Text to Video Prompting Guide — https://help.runwayml.com/hc/en-us/articles/42460036199443-Text-to-Video-Prompting-Guide (ngày truy cập 29/11/2026)
[S3] Prompt Architects — The Anatomy of a Video Prompt in Seven Parts — https://prompt-architects.com/blog/205-the-anatomy-of-a-video-prompt-seven-parts (ngày truy cập 29/11/2026)
[S4] MinionArts — Camera Angles and Shot Types for AI Microdrama — https://www.minionarts.com/blogs/camera-angles-shot-types-vertical-ai-microdrama (ngày truy cập 29/11/2026)
[S5] Luma Labs — How to Write AI Video Prompts — https://lumalabs.ai/news/write-ai-video-prompts (ngày truy cập 29/11/2026)
[S6] Reddit r/aivideomaking — Metropolis 1.600+ shot — https://www.reddit.com/r/aivideomaking/comments/1xo7upe/how_im_handling_character_scene_consistency/ (ngày truy cập 29/11/2026)
[S7] Runway — AI Video Prompting Guide: 92 Ready-to-Use Prompts — https://runway.com/resources/ai-video-prompting-guide (ngày truy cập 29/11/2026)
[S8] Montagea — AI Micro Drama Production: Vertical Video Workflow — https://montagea.com/blog/ai-micro-drama-vertical-video-workflow (ngày truy cập 29/11/2026)
[S9] Runway Help Center — Gen-4 Video Prompting Guide — https://help.runwayml.com/hc/en-us/articles/39789879462419-Gen-4-Video-Prompting-Guide (ngày truy cập 29/11/2026)
[S10] AI Revolution — Runway Gen-4/Gen-4.5/Aleph/Act-Two — https://ai-revolution.co.jp/media/what-is-runway-gen-4/ (ngày truy cập 29/11/2026)
[S11] Runway Help Center — Image to Video Prompting Guide — https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide (ngày truy cập 29/11/2026)
[S12] Reddit r/generativeAI — Keeping AI characters consistent — https://www.reddit.com/r/generativeAI/comments/1uwlh49/how_are_you_keeping_ai_characters_consistent (ngày truy cập 29/11/2026)
[S13] Kling — Release Notes: Kling 4.0 — https://kling.ai/release-note/release-notes/Kling_4 (ngày truy cập 29/11/2026)
[S14] Google Developers Blog — Introducing Veo 3.1 — https://developers.googleblog.com/en/introducing-veo-3-1-and-new-creative-capabilities-in-the-gemini-api/ (ngày truy cập 29/11/2026)
[S15] Mage.space Docs — First and Last Frames — https://docs.mage.space/features/first-and-last-frames (ngày truy cập 29/11/2026)
[S16] LTX Blog — Scene Coherence in AI Video — https://ltx.io/blog/scene-coherence-ai-video (ngày truy cập 29/11/2026)
[S17] Orelon — Short Film Production With AI — https://orelon.ai/blog/ai-short-film-production-workflow (ngày truy cập 29/11/2026)
[S18] Kling — VIDEO 3.0 Model Guide (bảng giá credit: 720p 6/9, 1080p 8/12 credit/giây, Voice Control +2) — https://kling.ai/quickstart/klingai-video-3-model-user-guide (ngày truy cập 29/11/2026)
[S19] Cloudflare Workers AI — Seedance 1.0 Pro (giá) — https://developers.cloudflare.com/ai/models/bytedance/seedance-1-pro/index.md (ngày truy cập 29/11/2026)
[S20] Domer AI — From Script to Shot List — https://domer.io/blog/ai-video-script-to-shot-list-preproduction-workflow (ngày truy cập 29/11/2026)
[S21] Bottle Rocket Content — How to Lip Sync AI Video — https://www.bottlerocketcontent.com/how-to-lip-sync-ai-video (ngày truy cập 29/11/2026)
[S22] Apiframe — Hailuo 02 vs 2.3 — https://apiframe.ai/guides/hailuo-versions-explained (ngày truy cập 29/11/2026)
[S23] Multigrid — Seeds, Determinism, and Reproducing an Image — https://multigrid.ai/learn/image-generation-seeds (ngày truy cập 29/11/2026)
[S24] iimagined.ai — Consistent Character AI: Complete Guide — https://iimagined.ai/blog/consistent-character-ai-complete-guide/ (ngày truy cập 29/11/2026)
[S25] HumanAIGC — Wan2.2 Animate — https://humanaigc.github.io/wan-animate (ngày truy cập 29/11/2026)
[S26] Runway Help Center — Performance Capture with Act-Two — https://help.runwayml.com/hc/en-us/articles/42311337895827-Performance-Capture-with-Act-Two (ngày truy cập 29/11/2026)
[S27] Toolcolumn — Kling AI Credits Explained (cập nhật 22/11/2026; giá credit Kling 3.0 và Kling 4.0) — https://www.toolcolumn.com/learn/kling-ai-credits-explained (ngày truy cập 29/11/2026)
[S28] Framesurfer — Kling AI Pricing (cập nhật 27/11/2026; gói Pro 32,56 USD/tháng cho 3.000 credit) — https://framesurfer.com/blogs/kling-ai-pricing (ngày truy cập 29/11/2026)
