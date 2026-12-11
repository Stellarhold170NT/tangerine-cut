---
chapter: ch10
title: "Sinh ảnh — tầng nền của mọi thứ"
source_chapters: [ch10]
anchors: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22]
review_after: 120d
---

# Chương 10. Sinh ảnh — tầng nền của mọi thứ

Sau khi kịch bản đã chốt ở Chương 9, giai đoạn 3 (GĐ3) của pipeline chín giai đoạn biến chữ thành dữ liệu hình ảnh: bảng ảnh nhân vật, bộ ảnh mốc cho từng trạng thái của nhân vật, và ảnh bối cảnh chuẩn cho từng không gian. Chương này dạy bốn kỹ năng theo đúng thứ tự đó: dựng character sheet như một buổi casting, sửa ảnh có kiểm soát, dựng location plate với bảng màu và ánh sáng chuẩn, rồi mở cổng duyệt ảnh mốc trước khi một shot video nào được sinh ra. Toàn bộ chi phí video của bạn về sau đứng trên những tấm ảnh này: một ảnh mốc sai có thể lan vào ba mươi đến năm mươi shot, còn một bộ ảnh đúng cho phép sinh hàng chục shot chỉ bằng vài chữ trong prompt.

GĐ3 gồm hai bước — 3a sinh ảnh và 3b khóa nhất quán; chương này là bước 3a, và vì ảnh rẻ hơn video nhiều lần, nó cũng là chỗ rẻ nhất trong cả chuỗi để chốt chất lượng cho phần phía sau. Người đang dựng lại phim Metropolis với hơn 1.600 shot tóm tắt nguyên tắc sống còn theo đúng cách đó: quyết định mọi thứ trước khi bấm sinh, lưu quyết định thành dữ liệu, và chỉ giao cho model video phần làm cho nó trông thật [S3]. Một tấm ảnh tốn từ vài cent đến hơn một chục cent mỗi lần sinh (tùy model, giá tại thời điểm tháng 11/2026), trong khi một clip video đắt hơn nhiều lần — mọi quyết định thẩm mỹ vì thế phải chốt ở tầng ảnh, tầng video chỉ nhận lệnh thực thi [S3]. Hệ quả vận hành: những tấm ảnh dưới đây không phải hình minh họa mà là tài sản dữ liệu — mỗi tấm có tên, phiên bản, trạng thái draft/locked/approved trong sổ cái đã mô tả ở Chương 8, và phải qua một cổng duyệt trước khi được phép dùng.

## 10.1 Character sheet nhiều góc: duyệt như một buổi casting

Chương 1 bạn đã gặp *character sheet* — bảng ảnh thể hiện cùng một nhân vật ở nhiều góc nhìn — ở mức bài tập 90 phút. Trong sản xuất thật, hãy nghĩ về nó như một buổi *casting*: mục tiêu không phải tấm ảnh đẹp nhất, mà là một gương mặt đủ đặc trưng để khán giả nhận ra trong một giây trên màn hình điện thoại, và đủ "diễn được" qua hàng chục biểu cảm. Cách hiệu quả nhất là gắn cho nhân vật một chi tiết neo nhỏ lặp lại ổn định: nốt ruồi dưới mắt, vết sẹo lông mày, chiếc kính, cặp ghim tóc. Chi tiết neo cho mắt khán giả một điểm bám, và cho bạn một tiêu chí khách quan khi duyệt: theo kinh nghiệm cộng đồng, model bám chi tiết cụ thể tốt hơn mô tả chung chung kiểu "xinh đẹp, cuốn hút".

Trước khi mở công cụ sinh ảnh, từ bible nhân vật ở Chương 9, chốt một đoạn mô tả chuẩn 50–80 từ: gương mặt, tóc, trang phục, dáng người, nét mặt thường trực — rồi mọi prompt dùng nguyên văn đoạn đó. Hãy sinh sheet ở trạng thái trung lập: tóc gọn, mặt sạch, trang phục gốc. Một nhà làm phim đã hoàn thành phim ngắn 12 phút khuyên coi nhân vật như một hệ thống: một trạng thái trung lập, một cơ thể trung lập, một trang phục gốc, rồi các biến trạng thái bật/tắt — ướt, bẩn, bị thương, khóc — sinh sau từ chính bản gốc đó [S2][S4]. Gốc mà lộn xộn thì mọi biến thể chỉ nhân thêm độ lộn xộn.

Prompt mẫu cho bước này, phiên bản sản xuất:

```
Ảnh character sheet gồm ba khung đứng cạnh nhau trên nền xám trung tính, cùng một nhân vật:
khung trái là chân dung cận chính diện; khung giữa là thân toàn phần chính diện, KHÔNG chụp
đầu; khung phải là nhìn từ lưng. Nhân vật: [dán mô tả 50–80 từ]. Tóc, trang phục và chi tiết
neo giống hệt nhau ở cả ba khung. Ảnh chụp thực tế sắc nét, ánh sáng studio dịu và đều, khung
dọc 9:16, không có chữ.
```

Cấu trúc ba khung này không phải tuỳ hứng: một phần ba là chân dung cận chính diện, một phần ba là thân toàn phần chính diện nhưng không chụp đầu — khung phụ ít chi tiết dễ sinh "gương mặt thứ hai" lẫn vào quá trình sinh video — và một phần ba là nhìn từ lưng cùng trang phục; nền luôn xám trung tính vì màu nền dễ bị model sao chép vào cảnh thật [S2]. Bộ anchor — ảnh mốc, tấm ảnh chuẩn mà mọi shot sau phải giống vào, như định nghĩa ở Chương 1 — khuyến nghị gồm 3–4 góc sạch cộng một cận mặt, sinh trong một ảnh duy nhất để các góc khớp nhau, ô ảnh lớn, ít chữ; nhồi chín ô nhiều góc phụ phản tác dụng, vì model hạ độ phân giải ảnh nguồn và làm chi tiết gương mặt vỡ [S1].

Về công cụ, kết quả thử nghiệm so sánh cho thấy Nano Banana 2, Nano Banana Pro, GPT Image 2 và Seedream đều giữ được gương mặt, tóc và toàn bộ trang phục — kể cả chi tiết nhỏ như cặp ghim tóc hay dây túi chéo — khi sinh bốn góc nhìn từ một ảnh tham chiếu duy nhất [S5]. Hai mẹo thực chiến đáng áp dụng ngay. Với Seedream 4.0: sinh trước một chân dung chính diện chuẩn làm nền tảng cho mọi ảnh sau, giữ mức biến đổi (denoise — mức model được phép thay ảnh gốc) dưới 0,6 để không mất độ giống, và cố định seed — số ngẫu nhiên quyết định "xúc xắc" của lần sinh — để gương mặt ổn định giữa các lô [S6]. Với Seedream 4.5 hoặc Nano Banana Pro: dùng chế độ sinh tuần tự để tạo trọn bộ *turnaround* — chuỗi ảnh trước/3/4/nghiêng/lưng — trong một lần gọi, cách này cho các góc khớp nhau tốt hơn sinh rời [S7]. Giá tham chiếu trên Gemini API tại thời điểm tháng 11/2026: Nano Banana 2.1 khoảng 0,0336 USD và Nano Banana 2 khoảng 0,067 USD mỗi ảnh 1K; Nano Banana Pro 0,134 USD cho 1K–2K và 0,24 USD cho 4K, riêng chế độ Batch/Flex của API tính nửa giá [S10]; Seedream 4.0 tính phẳng 0,03 USD mỗi ảnh ở mọi độ phân giải 1K–4K [S11] — mười lượt thử trên dòng giá chuẩn tốn khoảng 0,30–0,70 USD, còn chạy hết trên Nano Banana Pro thì khoảng 1,3 USD.

Duyệt sheet là việc của con người, và phải làm như duyệt casting thật: không nể nang, không chấp nhận "tạm". Đặt các khung cạnh nhau và trả lời lần lượt: cả ba có phải cùng một người không; gương mặt có đủ nét để ai đó miêu tả lại được không; trang phục có đồng bộ tuyệt đối không; chi tiết neo có đúng chỗ ở cả ba góc không; bàn tay (nếu hiện trong khung) có đủ năm ngón không. Soi kỹ những vùng model hay trôi nhất khi nhân vật chuyển góc: đường chân tóc, quai hàm và tai; với trang phục, lỗi nằm ở đường may và các lớp áo [S14]. Một sheet lệch nhẹ hôm nay sẽ trở thành mười gương mặt hơi khác nhau sau ba mươi shot.

Sheet đạt thì cắt từng khung thành file riêng và đặt tên theo phiên bản — an_face_v2.png, an_threequarter_v2.png, an_full_v2.png, an_back_v2.png — rồi nạp vào kho tài nguyên nhân vật của dự án (Chương 8). Đừng vội chuyển bộ tham chiếu sang locked: kinh nghiệm từ cộng đồng Vidu cho thấy một nhân vật cần được thử ở ít nhất ba bối cảnh khác nhau trước khi chốt [S15]. Khi đã chốt, hãy "element hóa" nhân vật — biến bộ ảnh thành tài nguyên tái sử dụng của model video. Kling cho nạp 1–4 ảnh chủ thể bằng tính năng Elements, và bạn có thể đặt cả bối cảnh và trang phục thành element riêng [S16]; thư viện Element của Kling 3.0 yêu cầu mỗi element tối thiểu hai ảnh (một chính, một bổ sung) và tối đa bốn ảnh, tái sử dụng xuyên dự án [S17]; Kling 4.0 nâng lên tối đa 15 tài sản tham chiếu cùng 10 khung hình chính trong một cảnh [S18]. Vidu khuyến nghị 3–5 ảnh tham chiếu, cùng phong cách, không mâu thuẫn prompt [S14]. Midjourney với Omni Reference (--oref) chỉ nhận một ảnh mỗi prompt, trọng số mặc định 100, và đẩy cao dễ làm ảnh suy giảm chất lượng [S19] — chỉ là đường dự phòng, không phải xương sống.

Một nguyên tắc pháp lý không thoả hiệp: gương mặt trong sheet phải hoàn toàn tổng hợp, không dựa vào ảnh người thật có thể nhận diện được — Chương 7 đã lý giải vì sao; nhớ cả quy tắc watermark ở mục 10.2 để giữ nguyên bằng chứng nguồn gốc của ảnh.

## 10.2 Sửa ảnh có kiểm soát: kỹ năng lặp trăm lần

Từ sheet gốc, phần lớn công việc ảnh là *chỉnh sửa theo lệnh* (*instruction-based editing*): nạp ảnh đã có kèm một câu lệnh chữ, model thay đổi đúng vùng được yêu cầu — khác sinh từ trắng, nơi model tự tưởng tượng mọi thứ. Ba nhóm việc chiếm gần hết khối lượng. Thứ nhất, biến trạng thái nhân vật theo nhịp kịch bản: ướt mưa, xộc xệch sau ẩu đả, mắt đỏ sau khóc. Thứ hai, trang phục theo cảnh và theo tập — nhân vật phim dọc đổi đồ nhiều lần trong một ngày "trên màn hình". Thứ ba, đạo cụ và biểu cảm cho từng khung đầu của từng shot. Một tập 1–3 phút của thể loại này cần khoảng 12–90 shot tùy thời lượng và nhịp cắt: bám dải quy ước 2–5 giây một shot đã chốt ở Chương 2, một phút cho 12–30 shot, ba phút cho 36–90. Vùng trung bình thực nghiệm mục tiêu là 25–45 shot, ứng với tập khoảng 1,5–2,5 phút ở nhịp 3–4 giây một shot — 90–150 giây ở nhịp đó cho khoảng 22–50, 25–45 nằm gọn trong đó, khớp luôn tập chuẩn 150 giây, 45 shot của Chương 14. Mỗi shot cần một đến hai khung đầu, nên khâu sửa ảnh của bạn sẽ được lặp lại cả trăm lần mỗi tập, và làm nó thiếu kỷ luật là cách đắt nhất để phá nhất quán.

Bảng so sánh công cụ sửa ảnh tham chiếu (giá tại thời điểm tháng 11/2026):

| Công cụ | Giá tham chiếu mỗi ảnh | Sức mạnh giữ nhân vật khi sửa | Điểm mạnh riêng | Lưu ý |
|---|---|---|---|---|
| Nano Banana 2/2.1 (Google) | 0,033–0,067 USD (1K; NB2.1 0,0336, NB2 0,067) [S10] | giữ độ giống tới 4 nhân vật, 10 vật thể [S9] | chỉnh sửa hội thoại nhiều lượt, nhanh, rẻ | đủ dùng cho mọi sửa hàng ngày |
| Nano Banana Pro (Google) | 0,134 USD (1K/2K), 0,24 USD (4K) [S10] | tới 5 nhân vật, 14 vật thể trong một quy trình [S8][S9] | chữ trong ảnh sắc nét; điều khiển ánh sáng theo lệnh | đắt gấp hai đến bốn lần dòng NB2/2.1; Batch/Flex tính nửa giá |
| Seedream 4.0 (ByteDance) | 0,03 USD phẳng 1K–4K [S11] | giữ đặc trưng chủ thể qua tham chiếu [S11] | tráo trang phục giữa hai ảnh: "thay trang phục ảnh 1 bằng trang phục ảnh 2"; sinh lỗi không tính tiền [S11] | tông màu đôi khi lệch hệ Google, cần hiệu chỉnh |
| GPT Image 2/2.5/2.6 (OpenAI) | tính theo token, tương đương 0,006–0,211 USD mỗi ảnh tùy chất lượng [S21] | hỗ trợ *inpainting* — tô lại một vùng được che — tới 16 ảnh đầu vào [S21] | hiểu lệnh phức tạp nhiều điều kiện | phải để ý cả tiền token ảnh đầu vào |

Bảy quy tắc sửa ảnh có kiểm soát, rút từ kinh nghiệm của những người đã đi qua nghìn lần sửa:

1. Một lệnh, một thay đổi. Lệnh ghép "đổi áo, đổi tóc, đổi luôn phông" mời model tự sáng tác ở những vùng bạn không nhắc tới; tách lệnh ra từng bước, mỗi bước duyệt một lần.
2. Luôn sửa từ bản anchor đã chốt (locked), không sửa chồng lên bản đã sửa nhiều lần — mỗi lần sửa cho ra một phiên bản file mới, anchor không bị ghi đè. Mỗi lớp sửa là một lần model vẽ lại toàn ảnh, và sai số ở gương mặt tích lũy qua từng lớp.
3. Viết biên giới hạn vào chính câu lệnh: "chỉ thay đổi chiếc áo; giữ nguyên gương mặt, tóc, tay, tư thế, ánh sáng và phông nền" — model cần được nói rõ cái gì không được đụng tới.
4. Sau mỗi lần sửa, đặt ảnh cạnh anchor và soi ba vùng: mắt, quai hàm, đường chân tóc [S14]. Lệch một trong ba vùng thì hủy, đừng "chữa cháy" bằng lớp sửa tiếp theo.
5. Ghi log mỗi lần sửa vào generate log (bảng GenerationRun) của Chương 8: ảnh gốc phiên bản nào, lệnh gì, kết quả giữ hay hủy. Prompt chỉ được phụ thêm phiên bản mới, không sửa bản cũ — quy ước audit của toàn sách.
6. Cố định seed khi cần tái lập đúng biến thể đã duyệt: Vidu công bố tham số seed trong API, và cùng seed với mọi thiết lập giữ nguyên cho kết quả lặp lại được [S20]; nhưng seed chỉ tái lập một ảnh, không thay thế tham chiếu ảnh khi giữ nhân vật qua nhiều ảnh.
7. Quy tắc ba vòng: mỗi ảnh được sửa tối đa ba vòng; không đạt thì quay về quyết định gốc — sinh lại sheet với prompt khác, đổi chi tiết neo, hoặc thiết kế lại nhân vật — thay vì mải sửa vòng thứ tư (phân tích ở mục 10.4).

Hai prompt mẫu dùng lại được. Đổi trang phục:

```
Sửa ảnh: thay áo sơ mi trắng của nhân vật bằng áo khoác len xám đậm, bên trong vẫn là áo
thun đen. Chỉ thay đổi trang phục; giữ nguyên gương mặt, kiểu tóc, dáng người, tư thế, ánh
sáng và phông nền. Ảnh chụp thực tế sắc nét, không có chữ.
```

Đổi biểu cảm:

```
Sửa ảnh: đổi biểu cảm của nhân vật thành sợ hãi kiềm chế — mắt mở rộng, môi mím, vai hơi
gồng. Chỉ thay đổi vùng mặt; giữ nguyên tóc, trang phục, tư thế, ánh sáng, phông nền và bố
cục khung hình.
```

Ngoài sửa lẻ, hãy chủ động dựng một *thư viện biểu cảm* cho mỗi nhân vật chính: từ anchor trung lập, sinh sáu đến tám biểu cảm hay gặp của thể loại — bình thản, căng thẳng, sốc, giận dữ, bật khóc, cười cay đắng, nhìn xa trống rỗng — rồi đưa từng file vào sổ cái như anchor; chúng cũng phải qua cổng duyệt ở mục 10.4 trước khi dùng làm khung đầu. Khi vào giai đoạn sinh shot, khung đầu của shot nào lấy đúng file biểu cảm đã approved theo beat của shot đó trong shot list (Chương 9). Đây là khuyến nghị thực hành (chưa có benchmark công khai), nhưng lợi ích kép rõ ràng: giảm số lần sinh mới lúc gấp, và mọi shot của cùng một beat dùng đúng một "bản diễn" đã duyệt.

Hai lưu ý vận hành cho đội sản xuất ở Việt Nam. Một, mọi ảnh do model Gemini sinh hoặc chỉnh đều mang SynthID — dấu nước vô hình cài trong pixel — và không có cách chính thức để tắt [S9]: đó là điều tốt cho hồ sơ compliance của bạn, nhưng đừng bao giờ dùng công cụ "tẩy watermark" — ngoài nguy cơ vi phạm điều khoản dịch vụ, bạn còn phá hủy chính bằng chứng nguồn gốc mà Cổng 3 ở Chương 15 sẽ đòi xem. Hai, trên ứng dụng Gemini, ảnh ở gói Free/Pro gắn nhãn hiển thị; từ tháng 8/2026 Google cho phép tắt nhãn qua cài đặt Media Watermark trong ứng dụng, nhưng tại Việt Nam chỉ tài khoản AI Ultra được tắt [S12]. Ảnh sản xuất của bạn nên sinh qua Google AI Studio hoặc API — Google loại AI Studio khỏi watermark hiển thị [S13] — còn SynthID vô hình vẫn còn nguyên trên mọi ảnh. Nghĩa vụ pháp lý ở Việt Nam khớp với kỷ luật này: Điều 11 Luật Trí tuệ nhân tạo 134/2025/QH15 và Nghị định 142/2026/NĐ-CP yêu cầu hình ảnh, video do AI tạo phải mang dấu kỹ thuật máy đọc được, còn nhãn hiển thị bắt buộc khi nội dung mô phỏng người thật hoặc tái hiện sự kiện thực; SynthID còn nguyên trong file cung cấp dấu kỹ thuật dạng máy đọc được ngay từ khâu sinh ảnh, còn nhãn hiển thị cho tác phẩm hoàn chỉnh — gắn ở đầu/cuối phim hoặc trong mô tả — thuộc khâu phát hành, nơi Cổng 3 kiểm bằng chứng (Chương 15).

## 10.3 Location plate, bảng màu và ánh sáng chuẩn

*Location plate* — ảnh bối cảnh chuẩn không có người — đã xuất hiện ở Chương 1 như một tấm ảnh duy nhất. Ở quy mô sản xuất, mỗi bối cảnh cần một "hồ sơ" gồm ba lớp: plate, quy ước ánh sáng, và bảng màu. Bộ ba này sống trong continuity bible của Chương 9 và tham chiếu cho mọi shot diễn ra tại không gian đó.

Lý do phải làm cẩn thận nằm ở loại lỗi khó thấy nhất của phim AI: trôi ánh sáng. Khán giả không gọi tên được "ánh sáng shot này lệch ba mươi độ", nhưng họ cảm nhận rằng khung này không còn cùng một phòng, và niềm tin vào thế giới phim tụt xuống từng chút một. Trong năm loại nhất quán mà Chương 11 sẽ khóa — nhận dạng, trang phục, tư thế, ánh sáng, không gian — ánh sáng là loại duy nhất không có chi tiết neo cụ thể để soi bằng mắt, nên nó phải được neo bằng văn bản trước khi sinh.

Prompt mẫu plate, phiên bản sản xuất:

```
Ảnh chụp thực tế phong cách điện ảnh: phòng khách căn hộ cũ, buổi chiều muộn, nắng xiên qua
rèm voan từ bên trái khung hình. Tông màu chủ đạo: nâu gỗ, be, cam nhạt. Ghế sofa vải xám,
bàn gỗ thấp, một chiếc điện thoại úp trên bàn, cây kim tiền ở góc phải. Không có người, khung
dọc 9:16, chi tiết rõ, không có chữ.
```

Prompt plate có ba thành phần quan trọng hơn mọi thứ khác. Thời điểm trong ngày kèm hướng nắng — "buổi chiều muộn, nắng xiên từ trái" — vì ánh sáng là thứ kể chuyện thời gian: plate quán cà phê buổi sáng của Chương 1 nghĩa là mọi shot trong quán đó đều thuộc buổi sáng. Bảng màu 3–5 màu chủ đạo gọi bằng tên, ghi nguyên văn vào bible và lặp lại nguyên cụm trong prompt của mọi khung đầu sinh tại bối cảnh này: model "tin chữ", nên một prompt shot quên nhắc tông màu sẽ tự chọn tông khác. Đạo cụ xuất hiện kèm vị trí, vì mỗi đạo cụ lặp lại xuyên cảnh — chiếc nhẫn, chiếc điện thoại, tách trà — cần một mini-anchor riêng như nhân vật: Nano Banana Pro giữ độ trung thực tới 14 vật thể trong một quy trình [S8], còn Kling 4.0 cho phép vật và bối cảnh là những tài sản tham chiếu độc lập [S18]. Đạo cụ đổi hình dạng giữa các shot là nguồn lỗi tính liền mạch rẻ tiền nhất để phòng ngay từ tầng ảnh.

Thuật ngữ cần ghi vào bible là *key light* — nguồn sáng chính, quyết định hướng bóng trên gương mặt. Quy ước của quy trình: mỗi bối cảnh ghi một cụm key light ngắn ("nắng cửa sổ trái, ấm", "đèn trần vàng, tối") và lặp nguyên cụm trong mọi prompt shot tại đó. Khi kịch bản cần cùng một phòng ở hai thời điểm — cuộc cãi vã buổi chiều và lời xin lỗi đêm khuya — hãy làm hai plate riêng cho hai trạng thái ánh sáng thay vì chỉnh plate sáng thành đêm; mỗi trạng thái ánh sáng là một tài sản độc lập, hệt như một trang phục.

Plate có ba công dụng ở các giai đoạn sau. Thứ nhất, là chuẩn đối chiếu khi duyệt khung đầu: đặt khung đầu cạnh plate và kiểm hướng nắng, tông màu, vị trí đạo cụ. Thứ hai, là ảnh tham chiếu bối cảnh nạp trực tiếp vào model video: Kling cho phép đặt bối cảnh thành element riêng [S16]; Vidu gọi từng ảnh tham chiếu bằng tên (@Tên) ngay trong prompt [S22], và tài liệu của Vidu nhấn mạnh ảnh tham chiếu phải cùng phong cách, không mâu thuẫn prompt, đồng thời cảnh góc rộng nhiều chuyển động làm giảm độ giống — nên ghép tham chiếu bối cảnh với tham chiếu con người để bù [S14]. Thứ ba, là nền cho shot phụ không có nhân vật. Vẫn ưu tiên sinh khung đầu từ anchor nhân vật kèm mô tả plate hơn là ghép người vào plate bằng lệnh sửa — cách sau tiện cho shot phụ nhưng dễ đánh đổi nhận dạng lấy tiện nghi. Về quy mô, một tập 1–3 phút của thể loại phố thị thường xoay quanh 4–6 bối cảnh; mỗi bối cảnh một plate chính cộng một biến thể đêm nếu cần — khoảng 4–12 ảnh cho cả tập. Với đơn giá tại thời điểm tháng 11/2026, tổng chi phí plate rơi vào khoảng 0,15–0,80 USD trên dòng giá chuẩn (4–12 ảnh × 0,0336–0,067 USD), còn nếu plate nào dùng Nano Banana Pro thì các ảnh đó vẫn chỉ khoảng 0,55–1,60 USD (ước tính từ mức giá [S10][S11]).

## 10.4 Cổng duyệt ảnh mốc: chốt trước khi sinh shot

Mọi tài sản qua ba mục trên phải qua một cổng duyệt (*gate review*) — điểm kiểm có tiêu chí cố định, có người ký và có bằng chứng — trước khi bước vào sinh shot. Theo data model của Chương 8, mỗi ảnh đi qua một trong ba trạng thái: nháp (*draft* — đang làm, đổi tự do), đã khóa (*locked* — đã chốt làm mốc; muốn thay đổi phải mở lock và ghi lý do vào vết kiểm toán, *audit trail*), đã duyệt (*approved* — đã qua duyệt có bằng chứng Approval: ai duyệt, khi nào, duyệt gì). Chỉ ảnh ở trạng thái approved mới được nạp làm khung đầu cho sinh shot — quy ước mà Chương 11 cũng giữ khi khóa bộ ảnh chuẩn. Đây là cổng nội bộ của bước 3a — đừng lẫn với ba cổng phát hành (kỹ thuật, kinh doanh–thẩm mỹ, quyền và tuân thủ) ở Chương 15; nó là điểm kiểm rẻ nhất của chuỗi: một lỗi bắt ở đây tốn chưa đến hai mươi cent để sửa, cùng lỗi đó đi tới shot tốn hàng chục lần sinh video.

Trước khi một ảnh mốc được chuyển từ draft sang locked, chạy checklist năm nhóm sau; mỗi mục phải kiểm được bằng mắt, không bằng cảm tính:

- Nhận dạng: gương mặt đặt cạnh anchor gốc là cùng một người; chi tiết neo còn nguyên; bàn tay đủ năm ngón; không biến dạng ở miệng, răng, đồng tử khi phóng to xem kỹ.
- Trang phục và đạo cụ: khớp phiên bản trang phục của cảnh trong bible; đường may và lớp áo không lệch so với anchor [S14]; đạo cụ đúng hình dạng mini-anchor.
- Ánh sáng và bảng màu: hướng nắng và key light khớp plate; tông màu nằm trong 3–5 màu của palette bối cảnh; độ tương phản phù hợp tông phim đã chọn.
- Kỹ thuật file: khung dọc 9:16 đúng; chiều ngắn của ảnh tối thiểu 1.024 pixel, khuyến nghị 2K cho các khung đầu sẽ làm video 1080p (suy ra từ độ phân giải đầu ra của các model ảnh hiện nay [S10][S11]); không có chữ, logo hay nhãn hiển thị; không có *artifact* — khối pixel lỗi, nét vẽ thừa, vật thể mờ ảo.
- Phong cách và pháp lý: cả bộ ảnh của cùng một tập cùng "chất phim" (ảnh chụp thật hoặc điện ảnh — chọn một cho cả phim, không pha trộn); gương mặt không trùng người thật nhận diện được; bản ghi nguồn quyền đầu vào (LicenseRecord, Chương 7) đầy đủ; SynthID và Content Credentials — nhãn nguồn gốc theo chuẩn C2PA (Coalition for Content Provenance and Authenticity) — còn nguyên trong file [S9][S13].

Cổng cần hai cặp mắt khác nhau. Kỹ sư prompt tự duyệt bản draft theo checklist — đó là tự kiểm; khi đủ tiêu chí, ảnh chuyển locked, nghĩa là đã chốt làm mốc. Bước ký approved phải thuộc người khác; trong đội sản xuất ba vai, đó là đạo diễn AI: người viết prompt khó thấy lỗi của chính mình sau hàng chục lần nhìn cùng một ảnh — hiện tượng cộng đồng gọi vui là "mù quen mắt". Mỗi chữ ký thành một bản ghi Approval trong sổ cái — chỉ tốn một dòng, nhưng biến "chúng tôi thấy ổn" thành quy trình có kiểm toán, và là đầu vào bắt buộc của Cổng 3 khi phát hành (Chương 15).

Áp quy tắc ba vòng cho cả cổng: mỗi ảnh mốc được sửa tối đa ba vòng; hết ba vòng mà chưa đạt, đừng sửa vòng thứ tư — quay về quyết định gốc: sinh lại sheet với prompt khác, đổi chi tiết neo, hoặc thiết kế lại nhân vật. Kinh nghiệm chung của cộng đồng là ảnh bị sửa qua quá nhiều vòng thường mang một "độ mệt" khó gọi tên, và tổng chi phí vượt giá làm lại từ đầu [S3]. Con số ba là quy ước khởi điểm của quy trình, sẽ tinh chỉnh theo pilot.

Cổng khép lại bằng danh sách điều kiện mở khóa giai đoạn sinh shot — trạng thái "đủ điều kiện vào xưởng": mọi nhân vật xuất hiện trong tập đều có bộ anchor approved; mọi bối cảnh đều có plate approved kèm palette — bảng màu — và key light ghi trong bible; thư viện biểu cảm cho các beat quan trọng đã duyệt xong; bảng phân cảnh của Chương 9 đã gán cho mỗi shot một cặp nhân vật–trạng thái trỏ đúng phiên bản ảnh. Chỉ khi danh sách đó gạch hết dòng, credit của bạn mới được phép chảy vào model video — vì từ đây mỗi lần thử tính bằng credit thay vì bằng cent. Việc còn lại của giai đoạn 3 thuộc về bước 3b — khóa nhất quán: biến bộ ảnh đã duyệt thành cơ chế khóa phiên bản bền qua các tập; đó là toàn bộ nội dung của Chương 11.

### Tóm tắt chương

Chương 10 biến giai đoạn sinh ảnh từ việc "làm vài tấm hình" thành việc xây tầng dữ liệu hình ảnh của bộ phim. Character sheet được duyệt như casting: mô tả chuẩn 50–80 từ dùng nguyên văn, sheet ba khung trên nền xám, một chi tiết neo riêng, và soi đúng vùng hay trôi — đường chân tóc, quai hàm, tai và đường may. Sửa ảnh theo lệnh là kỹ năng lặp trăm lần mỗi tập, vận hành bằng bảy quy tắc, đứng đầu là một lệnh một thay đổi và luôn sửa từ bản anchor đã chốt. Mỗi bối cảnh cần một hồ sơ ba lớp: plate, key light và bảng màu 3–5 màu ghi nguyên văn trong bible lẫn mọi prompt shot. Cổng duyệt ảnh mốc với checklist năm nhóm và hai cặp mắt khác nhau bảo đảm chỉ ảnh đã duyệt (approved) mới được làm khung đầu. Khi cổng khép, bộ ảnh được trao cho bước 3b ở Chương 11 để khóa thành phiên bản — mảnh ghép cuối của bài toán nhất quán nhân vật.

### Nguồn chương

[S1] Reddit r/AiVideos_NoRules — This is how you get character consistency between shots — https://www.reddit.com/r/AiVideos_NoRules/comments/1v1i2ls/this_is_how_you_get_character_consistency_between/ (ngày truy cập 29/11/2026)
[S2] Reddit r/aifilmmaking — What I learned about character consistency while making a 12-minute film — https://www.reddit.com/r/aifilmmaking/comments/1w484j8/what_i_learned_about_character_consistency_while/ (ngày truy cập 29/11/2026)
[S3] Reddit r/aivideomaking — How I'm handling character & scene consistency (dựng lại Metropolis, 1.600+ shot) — https://www.reddit.com/r/aivideomaking/comments/1xo7upe/how_im_handling_character_scene_consistency/ (ngày truy cập 29/11/2026)
[S4] Reddit r/aifilmmaking — Everything I've learned after 1 year of AI filmmaking — https://www.reddit.com/r/aifilmmaking/comments/1v7hm7e/everything_ive_learned_after_1_year_of_ai/ (ngày truy cập 29/11/2026)
[S5] SkyStudio AI — AI Character Turnaround Tools (so sánh Nano Banana 2/Pro, GPT Image 2, Seedream) — https://skystudioai.com/en/guides/ai-character-turnaround-tools/ (ngày truy cập 29/11/2026)
[S6] Sider — How to use Seedream 4.0 for consistent characters: a step-by-step playbook — https://sider.ai/blog/ai-tools/how-to-use-seedream-4-0-for-consistent-characters-a-step-by-step-playbook/ (ngày truy cập 29/11/2026)
[S7] AtlasCloud AI — Character Sheet (thư viện kỹ năng: sinh tuần tự turnaround) — https://github.com/AtlasCloudAI/atlas-cloud-skills/blob/main/library/visual/character-sheet.md (ngày truy cập 29/11/2026)
[S8] Google DeepMind — Nano Banana Pro (Gemini 3 Pro Image), trang model — https://deepmind.google/models/gemini-image/pro/ (ngày truy cập 29/11/2026)
[S9] Google AI for Developers — Nano Banana image generation (tài liệu Gemini API: giới hạn tham chiếu, SynthID) — https://ai.google.dev/gemini-api/docs/image-generation (ngày truy cập 29/11/2026)
[S10] Google Cloud — Model Garden Pricing (giá Gemini 3 Pro Image và dòng Nano Banana) — https://cloud.google.com/model-garden/pricing (ngày truy cập 29/11/2026)
[S11] BytePlus ModelArk — Seedream 4.0 (giá, chỉnh sửa theo lệnh, multi-image fusion) — https://docs.byteplus.com/en/docs/ModelArk/1824718 (ngày truy cập 29/11/2026)
[S12] Google Support — Manage watermark settings in Gemini Apps — https://support.google.com/gemini/answer/17405358 (ngày truy cập 29/11/2026)
[S13] WipeTheAI — Gemini and Nano Banana watermarks: sparkle, SynthID, C2PA — https://wipetheai.com/guides/gemini-nano-banana-image-watermarks (ngày truy cập 29/11/2026)
[S14] Vidu — Consistent Character AI — https://www.vidu.com/blog/consistent-character-ai (ngày truy cập 29/11/2026)
[S15] Vidu — Character Creator for AI Video — https://www.vidu.com/blog/character-creator-ai-video (ngày truy cập 29/11/2026)
[S16] Kling AI — AI Video Character Consistency (tính năng Elements) — https://kling.ai/quickstart/ai-video-character-consistency (ngày truy cập 29/11/2026)
[S17] Kling AI — Element Library 3.0 User Guide — https://kling.ai/quickstart/klingai-element-library-3-user-guide (ngày truy cập 29/11/2026)
[S18] Kling AI — Kling 4.0 User Guide — https://kling.ai/quickstart/kling-4-model-user-guide (ngày truy cập 29/11/2026)
[S19] Midjourney Docs — Omni Reference — https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference (ngày truy cập 29/11/2026)
[S20] Vidu Platform (Trung Quốc) — Reference to Video API (tham số seed) — https://platform.vidu.cn/docs/reference-to-video (ngày truy cập 29/11/2026)
[S21] OpenAI — API Pricing (dòng GPT Image) — https://developers.openai.com/api/docs/pricing (ngày truy cập 29/11/2026)
[S22] Vidu — AI Reference to Video (cú pháp @Tên) — https://www.vidu.com/ai-reference-to-video (ngày truy cập 29/11/2026)
