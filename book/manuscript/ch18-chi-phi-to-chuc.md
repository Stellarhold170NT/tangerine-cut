---
chapter: ch18
title: "Chi phí, tổ chức và nhịp sản xuất"
source_chapters: [ch18]
anchors: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S33, S34]
review_after: 120d
---

# Chương 18. Chi phí, tổ chức và nhịp sản xuất

Chương 17 đã dựng ba nhóm chỉ số và để lại hai ô vận hành trong bảng báo cáo tuần: chi phí mỗi phút dùng được và người-giờ mỗi tập. Chương này lấp hai ô đó bằng con số — công thức chi phí theo số shot, ba cấu hình ngân sách, và một khung nhịp sản xuất trình bày theo khoảng có điều kiện thay vì lời hứa; phần cuối chuyển các chỉ số thành KPI từng vai gắn vào họp lỗi tuần của Chương 15. Phạm vi phân định từ đầu: Chương 17 đo hiệu quả kinh doanh — giữ chân, paywall, ROAS; chương này chỉ đo chi phí sản xuất và tổ chức đội, không đo lại chỉ số thị trường. Mọi đơn giá ghi tại thời điểm tháng 11/2026; giá dịch vụ AI đổi theo tuần, hãy coi các bảng là ảnh chụp.

## 18.1 Ba cấu hình ngân sách: từ 35 đến 650 USD mỗi tháng

### 18.1.1 Công thức chi phí theo số shot

Nền tảng của mọi con số là cách nền tảng thu tiền: gói tháng kèm *credit* — đơn vị ảo bị trừ mỗi lần sinh video, ảnh hoặc giọng — hoặc đường *API* trả theo giây video, ký tự giọng. Hai chi tiết quyết định ngân sách hơn cả giá niêm yết. Một, credit gói tháng có hạn: Kling ghi rõ credit gói chỉ sống một tháng, dư thì mất, còn credit mua thêm (*top-up*) sống hai năm [S2]. Hai, chính sách khi sinh thất bại không thống nhất: Google Flow không trừ credit khi generation hỏng [S9], Seedream không tính tiền ảnh lỗi [S8], nhưng lượt thử lại trên Kling ăn thẳng vào quỹ credit của bạn [S2]. Hãy lập ngân sách theo số credit tiêu thụ mỗi tập, không theo giá gói in trên trang bán.

Với tập chuẩn của dự án — 150 giây, 45 shot trung bình 3,3 giây, hệ số tạo lại (*retry factor*) 3 — chi phí sinh video gói gọn trong một phép nhân:

```
Chi phí sinh video của tập = S × T × R × P
```

trong đó S là số shot, T là giây trung bình mỗi shot, R là hệ số tạo lại — số lần sinh chia số shot giữ được, đúng định nghĩa Chương 3, mặt bằng kiểm chứng 3–4 phương án mỗi shot [S21] — và P là đơn giá mỗi giây của đường bạn chọn. Bảng 18.1 chạy phép nhân này qua bảy đường đi phổ biến.

Bảng 18.1. Chi phí sinh video một tập chuẩn 150 giây, 45 shot, hệ số tạo lại 3 (đơn giá tại thời điểm tháng 11/2026; các hàng tính theo giây video, riêng hàng Flow tính theo lượt sinh — Flow thu 10 credit mỗi generation cho clip 4, 6 hoặc 8 giây ở 720p, một shot lấy một clip rồi cắt bớt khi dựng)

| Đường đi | Một lượt toàn tập | Nhân hệ số 3 | Quy ra tiền |
|---|---|---|---|
| Kling 3.0 gói tháng, 720p không tiếng (6 credit/giây) | 900 credit | 2.700 credit | ≈ trọn gói Pro 3.000 credit (32,56 USD) [S1][S2] |
| Kling 3.0 gói tháng, 1080p có tiếng native (12 credit/giây) | 1.800 credit | 5.400 credit | gói Pro cộng top-up ≈ 69 USD [S1][S2] |
| Kling API 3.0, 720p không tiếng (0,084 USD/giây) | 12,6 USD | 38 USD | trả theo dùng [S5] |
| Seedance 1.0 Pro API, 720p (0,0515 USD/giây) | 7,7 USD | 23 USD | trả theo dùng [S6][S7] |
| Seedance 1.0 Pro API, 1080p (0,122 USD/giây) | 18,3 USD | 55 USD | trả theo dùng [S6][S7] |
| Veo 3.1 Lite qua Flow (10 credit mỗi lượt sinh, clip 4/6/8 giây ở 720p) | 450 credit (45 lượt) | 1.350 credit | hơn một gói AI Pro; bù bằng 50 credit/ngày miễn phí, không cộng dồn [S9][S10] |
| CapCut Pro + Seedance 2.0 Mini 480p (0,007 USD/giây) | ≈ 1 USD | ≈ 3,2 USD | rẻ nhất, chất lượng thấp nhất [S16] |

Đọc đơn giá Kling 3.0 của bảng theo bốn mức: 720p không tiếng 6 credit/giây, có tiếng 9; 1080p không tiếng 8, có tiếng 12; bật Voice Control cộng thêm 2 credit/giây [S4]. Kling 4.0, ra mắt 15/10/2026, tính riêng — 10 credit/giây ở 720p và 15 ở 1080p, luôn kèm âm thanh [S34]. Sinh video là lớp đắt nhất; các lớp còn lại nhỏ hơn hẳn. Giọng: 2.800 ký tự thoại ≈ 2.800 credit ElevenLabs — chưa tới 10% gói Starter 6 USD; qua API Eleven v4 (0,08 USD mỗi 1.000 ký tự) chỉ khoảng 0,22 USD một tập [S11][S12][S13]. Khớp khẩu hình (*lip-sync*): Kling tính 1 credit mỗi giây video theo tài liệu API đối tác — chưa được xác nhận trực tiếp trên trang chính thức [S3] — nên 150 giây thoại ăn thêm khoảng 150 credit, hiệu dụng khoảng 1,6 USD theo đơn giá gói Pro; vì âm thanh native của Kling không có tiếng Việt [S4], đây là khoản bắt buộc của đường thoại tiếng Việt ở Chương 12. Ảnh nhân vật: cả một dự án 10 tập với Seedream 4.0 (0,03 USD/ảnh) tốn dưới 1 USD [S8]. Dựng nằm trong gói CapCut; upscale gần bằng không qua mức miễn phí của Flow hoặc gói Runway Max [S9][S15].

### 18.1.2 Ba cấu hình và những quy tắc kèm theo

Bảng 18.2. Ba cấu hình ngân sách tháng cho đội ba người (đơn giá tại thời điểm tháng 11/2026; quy đổi 1 USD ≈ 25.800 VND [S25])

| Hạng mục | Tối thiểu (35–45 USD) | Cân bằng (110–140 USD) | Chuyên nghiệp (450–650 USD) |
|---|---|---|---|
| Sinh video chính | Kling Standard 8,80 USD, 660 credit [S1] | Kling Pro 32,56 USD, 3.000 credit [S1] | Kling Premier 181,99 USD, 18.000 credit [S1] |
| Sinh video phụ, thử ý | Flow, 50 credit miễn phí/ngày [S9] | Google AI Pro 19,99 USD, 1.000 credit [S9] | Google AI Ultra 99,99 USD + Runway Max 76 USD [S9][S15] |
| Giọng nói | ElevenLabs Starter 6 USD [S11] | ElevenLabs Creator 22 USD, 121 phút giọng [S11] | ElevenLabs Pro 99 USD, 600.000 credit [S11] |
| Dựng, upscale | CapCut Pro 19,99 USD (giá web Mỹ) [S16] | CapCut Pro 19,99 USD [S16] | CapCut Pro + Topaz Video 299 USD/năm ≈ 25 USD/tháng [S16][S18] |
| Kịch bản, phân tích | gói miễn phí Gemini hoặc ChatGPT | ChatGPT Plus 20 USD | ChatGPT Pro 100–200 USD |
| Sản lượng kỳ vọng | 1–3 tập/tháng, 720p | 6–12 tập/tháng, 720–1080p | 30–60 tập/tháng, 1080p trở lên |
| Chi phí phần mềm mỗi tập | 10–35 USD | 25–70 USD | 40–120 USD |

Cộng thẳng các dòng của cấu hình chuyên nghiệp cho khoảng 600 USD khi ChatGPT Pro tính mức 100 USD, khoảng 700 USD ở mức 200; dải 450–650 là vùng dự trù khi bật tắt hạng mục — thay Premier bằng gói Ultra 159,99 USD cho 26.000 credit [S2], hoặc bỏ Runway Max và Topaz. Dòng sản lượng phải đọc cùng cột credit: Premier 18.000 credit chỉ đủ khoảng 3–7 tập nếu mọi tập đều sinh bằng Kling ở hệ số 3; muốn 30–60 tập, phần lớn tập phải chạy đường rẻ hoặc mua top-up [S1][S2]. Hai dòng cuối là ước tính tham chiếu, không phải cam kết nhà cung cấp. Với một dự án series điển hình, mức đề nghị là cấu hình cân bằng: đủ đa mô hình để so cách giữ nhất quán nhân vật (Chương 11), đủ giọng Creator cho khoảng 40 tập thoại, và phần mềm cả bộ 10 tập rơi vào 120–250 USD [ước tính] — khớp dự toán tập một của Chương 16 (23–25 USD đường gói tháng).

Bốn quy tắc đi kèm bảng. Một, mua theo tháng khi còn thử nghiệm: Veo 3.1 Fast và Quality bị rút khỏi Flow từ 05/12/2026, nhường chỗ cho Omni Flash 1.2 [S9], còn Sora 2 từng nằm trong ChatGPT Plus 20 USD rồi bị OpenAI đóng app ngày 26/4/2026, tắt API ngày 24/9/2026 [S19][S20] — giữ một đường chính và một đường dự phòng cho từng khâu; giá trong bảng là giá gia hạn, tháng đầu thường có giảm giá — Standard của Kling rơi quanh 6,99 USD [S1][S2]. Hai, kiểm tra quyền thương mại theo gói: Kling cấp từ Standard [S1], ElevenLabs từ Starter [S11]; mua nhầm gói thấp hơn nghĩa là output không có giấy phép — bằng chứng bắt buộc của Cổng 3 (Chương 15). Ba, giá theo vùng tài khoản: cùng gói CapCut Pro, Philippines 7,53 USD/tháng còn Anh 28,85 USD; ở Việt Nam, App Store niêm yết 222.000 ₫/tháng (≈ 8,6 USD) kèm gói Standard 117.000 ₫, trong khi trang web giữ 19,99 USD giá Mỹ [S16][S17]. Bốn, credit gói không cộng dồn; Vidu biến điều này thành lợi thế với *Off-Peak* — gom sinh vào giờ thấp điểm, 20–200 video mỗi ngày tùy gói [S14]; riêng Flow, khung cao điểm 14–17h UTC tài khoản miễn phí có thể bị chặn sinh video [S9].

Lựa chọn "không trả tiền mỗi tháng" là tự sinh trên card đồ họa: Wan 2.2 bản 5B cần 24 GB VRAM, khoảng 9 phút cho clip 5 giây 720p trên RTX 4090 [S23]; một tập 135 clip tốn khoảng 20 giờ GPU tuần tự: thuê RTX 4090 vào khoảng 7–18 USD (0,34–0,89 USD/giờ), thuê A100 80GB khoảng 13–44 USD (0,66–2,19 USD/giờ; mức rẻ nhất là chào bán marketplace Vast.ai, biến động theo host; RunPod Secure 2,09–2,19 tại 26/11/2026) [S24][ước tính] — mua đứt card chỉ hoàn vốn ở quy mô xưởng, bài toán của Chương 19.

### 18.1.3 Từ đơn giá đến chi phí mỗi phút dùng được

Mục 17.3 đã định nghĩa *usable* — những phút giữ lại trong bản xuất sau ba cổng phát hành; phút bị cắt, hỏng hoặc chưa đạt không vào tử số. Công thức nối hai đầu:

```
Chi phí mỗi phút dùng được = chi phí phần mềm của tập ÷ số phút dùng được
```

trong đó chi phí phần mềm của tập lấy từ phép nhân S × T × R × P cộng các lớp giọng, lip-sync, ảnh, upscale. Với tập 2,5 phút dùng được, ba cấu hình cho ba dải: 4–14, 10–28 và 16–48 USD mỗi phút [ước tính — tổng hợp từ đơn giá đã trích]. R nhích từ 3 lên 4 là chi phí sinh tăng một phần ba mà chất lượng không đổi — tiền trả cho prompt và ảnh mốc chưa chuẩn, không phải cho model.

Các mốc tham chiếu trọn gói — chi phí phần mềm mỗi tập theo series 10 tập, case tính cả công ba người ba ngày, chi phí manju AI so với quay thật — đã tập hợp và soi phạm vi ở mục 17.3; hai mốc thuần tính toán bổ sung ở đây: xưởng Trung Quốc ghi nhận 800–2.000 tệ một tập AI [S31], đơn giá tham chiếu khoảng 1 tệ mỗi giây trên 即梦 [S30]. Chênh lệch nằm ở phạm vi tính — nguyên tắc Chương 17 vẫn đúng: hỏi "con số này bao gồm những gì" trước khi so sánh.

## 18.2 Nhịp sản xuất: khoảng có điều kiện, không phải lời hứa

Câu hỏi hay gặp nhất của đội ba người: mỗi tuần làm được bao nhiêu tập? Trả lời trung thực: chưa có dữ liệu đủ để cam kết một con số duy nhất, kể cả con số "2–3 tập mỗi tuần" đang lưu hành; điều làm được là trình bày các khoảng đã công bố kèm điều kiện, rồi xây công thức để bạn tự đo.

Bốn nấc thang đã công bố. Nấc thấp nhất là studio lớn: Dashverse mất khoảng một tháng sản xuất cho mỗi giờ nội dung AI, giá 20.000–30.000 USD một giờ [S21]. Nấc giữa là kế hoạch pilot công bố: mùa pilot 20–30 tập cần 8–12 tuần, sau đó mỗi đợt hàng loạt rút còn 2–3 tuần [S21]. Nấc cao hơn: đội ba người thành thạo làm xong 10 tập 1,5–2 phút trong ba ngày, mỗi shot 3–4 phương án [S21] — khoảng 0,9 ngày-công một tập, lấy một ngày-công bằng 8 giờ công; phân tích độc lập cho 7–11 giờ công một tập — xấp xỉ một ngày-công — khi đội rút từ hơn 20 người xuống 1–3 người [S22]. Nấc đỉnh là xưởng Trung Quốc: 5 người 60 tập trong 6 ngày [S26], công ty 70–80 người duy trì 40–50 bộ mỗi tháng [S31], xưởng 500 người đạt một bộ manju mỗi ngày [S33]. Chênh lệch không nằm ở tốc độ máy sinh mà ở thư viện tài sản chuẩn hóa — trục của quy trình sáu bước "AI剧组" [S29] — cùng hệ số tạo lại và hàng đợi.

Riêng hệ số tạo lại là biến số lớn nhất — cách đo và hai mức tham chiếu đã ở mục 17.3: xưởng Trung Quốc tiêu khoảng 1.000 lần sinh cho 100 cảnh dùng được, hệ số 10 [S26][S28], đội chuyên nghiệp giữ 3–4 [S21]. Nhân bảng 18.1 với hệ số 10 thay vì 3, chi phí và nhịp đều xấu hơn gấp ba. Vì vậy chương này không thừa nhận lời hứa nhịp nào thiếu hai con số đo được: hệ số tạo lại thật và giờ công thật mỗi tập.

Bảng 18.3. Nhịp sản xuất ước tính theo kịch bản (tổng hợp từ nguồn đã trích; thay bằng số đo thật sau pilot)

| Kịch bản | Điều kiện | Người-công/tập | Nhịp tuần của đội 3 người |
|---|---|---|---|
| Mới, chưa có template | Hệ số tạo lại chưa đo; cảnh chủ lực chưa qua trần ba vòng của Chương 8 | 1–2 ngày-công | 1–3 tập; tuần đầu có thể 1–2 tập |
| Đã thành thạo | Hệ số ≈ 3; template chốt; sinh song song 2 luồng | 0,5–1 ngày-công | 4–8 tập đạt chuẩn |
| Đỉnh tham chiếu xưởng Trung Quốc | Thư viện tài sản lớn, nhân sự chuyên trách | khoảng 0,5 ngày-công | không suy trực tiếp cho đội 3 người |

Sáu điều kiện quyết định bạn ở hàng nào. Thứ nhất, độ chín tài sản: character sheet, prompt chuẩn và template CapCut chưa chốt thì dự toán nhân hệ số 1,5–2 [ước tính]. Thứ hai, hệ số tạo lại, như trên. Thứ ba, hàng đợi: 7–11 giờ chờ của phép sinh tuần tự đã tính ở mục 17.3 — chạy song song hai nền tảng hoặc gom sinh vào Off-Peak của Vidu [S14]. Thứ tư, thoại tiếng Việt: không dùng được âm thanh native của Kling [S4] nên mỗi câu đi thêm một lượt lip-sync theo giây. Thứ năm, tỷ lệ qua QC ba cổng: mỗi vòng trả về cộng ít nhất nửa ngày lịch; quy ước hai vòng nghiệm thu của Chương 15 bảo vệ nhịp. Thứ sáu, cảnh chủ lực: theo quy tắc của Chương 8, ngân sách thử đặt theo cảnh khó nhất trước khi làm cả tập, dừng sau ba vòng — tuần đầu của phim mới có thể tiêu gần hết cho một cảnh.

Từ các khoảng trên, công thức dự kiến nhịp tuần [khuyến nghị nội bộ]:

```
Nhịp tuần bền vững ≈ (người-công khả dụng mỗi tuần ÷ người-công/tập thực đo) × 0,5–0,7
```

Hệ số 0,5–0,7 bù cho hàng đợi, QC và vòng nghiệm thu — không có nguồn ngoài, chỉ là điểm khởi đầu. Ví dụ: 15 ngày-công chia 0,75 ngày-công mỗi tập nhân 0,6 cho khoảng 12 tập một tuần ở mức thành thạo; an toàn là hứa nửa con số đó. Khi Chương 16 điền cột "thực tế", thay mọi khoảng của bảng 18.3 bằng số của bạn.

Lưu ý cuối: hiệu ứng 80/20 — 80% phim AI Trung Quốc thua lỗ, chỉ 20% đầu bảng kiếm tiền [S27] — đã dựng ở Chương 17; nhịp sản xuất ở đây phục vụ vòng lặp xác thực hai tuần của chương đó: phim yếu chết nhanh trước khi tiêu ngân sách, không phải chạy đua số tập. Trong mô hình miễn phí–quảng cáo kiểu Hongguo, phút dùng được mới là doanh thu, nhưng chỉ khi đường giữ chân qua nổi ba tập đầu.

## 18.3 KPI từng vai và quy trình họp lỗi

Nguyên tắc thiết kế KPI gồm bốn điều. Một, mỗi KPI đo được ngay từ sổ cái mười bốn bảng của Chương 8 — cần thu thập dữ liệu mới là KPI sai chỗ. Hai, mọi ngưỡng là khởi điểm, hiệu chỉnh sau pilot như rubric Chương 12 và 15. Ba, mỗi KPI gắn một quyết định; chỉ số không đổi cách ai đó làm việc là trang trí. Bốn, KPI không gắn lương — trong đội ba người, làm đẹp chỉ số là tự lỡ mình; KPI là kính chẩn đoán, không phải công cụ kỷ luật.

Bảng 18.4. KPI khởi điểm theo vai (ngưỡng là khuyến nghị nội bộ, hiệu chỉnh sau pilot)

| Vai | KPI | Đo từ đâu | Ngưỡng khởi điểm |
|---|---|---|---|
| Đạo diễn AI | Tỷ lệ tập qua Cổng 2 ngay lần chấm đầu (*first-pass yield*) | Rubric Cổng 2, sổ cái | ≥ 70% sau khi template chốt |
| Đạo diễn AI | Số vòng thử cảnh chủ lực | GenerationRun | ≤ 3 vòng, theo điều kiện dừng cảnh chủ lực của Chương 8 |
| Kỹ sư prompt & asset | Hệ số tạo lại | GenerationRun | ≤ 3; ≤ 2,5 sau chuẩn hóa |
| Kỹ sư prompt & asset | Chi phí credit/tập so dự toán | ModelSnapshot, GenerationRun | lệch ≤ 20% |
| Kỹ sư prompt & asset | BLOCKER trôi nhân vật hoặc thiếu bằng chứng quyền | Defect | 0 |
| Biên tập viên | Tỷ lệ lỗi hình–âm bắt tại Cổng 1 | Defect theo cổng | ≥ 90% |
| Biên tập viên | Độ lệch bản dựng so animatic đã khóa | Đối chiếu timeline | trong ±10% |
| Biên tập viên | Người-giờ dựng mỗi tập | Nhật ký cá nhân | ≤ 4 giờ sau khi template chốt |

Cách đọc theo vai. Đạo diễn AI mang hai KPI từ trong ra ngoài, cả hai đo chất lượng quy trình; tiếng vọng thị trường của quyết định hook, cliffhanger và nhịp anh ta chủ trì không đo lại ở đây — chỉ số nội dung tập phát hành thuộc nhóm kinh doanh của Chương 17, với ngưỡng và quyết định riêng trong bảng 17.3. Kỹ sư prompt và asset giữ hệ số tạo lại và chi phí credit, cộng một KPI bằng không: trôi nhân vật đắt về chất lượng, thiếu giấy phép đắt về pháp lý, và không lỗi nào được sống trên bản phát hành. Biên tập viên đo bằng khả năng chặn sớm: lỗi bắt tại Cổng 1 tốn một lần dựng lại, ra tới nền tảng tốn tập phim.

Các KPI sống trong họp lỗi tuần 30 phút mà Chương 15 đã dựng năm mục cố định: đếm defect theo giai đoạn, xác định ba lỗi lặp, nuôi checklist, đọc wontfix, chi phí sửa. Chương 18 thêm lượt đọc thứ sáu, 5 phút cuối, cho ba đường cong vận hành — hệ số tạo lại, chi phí mỗi phút dùng được, người-giờ mỗi tập theo tuần — lấy thẳng từ nhóm Vận hành của báo cáo tuần Chương 17; cách đo từng chỉ số đã định nghĩa ở mục 17.3, chương này chỉ gắn chúng vào vai. Ba quy tắc gắn vào lượt đọc này. Một, lỗi lặp từ lần thứ hai thành điểm checklist. Hai, chi phí mỗi tập lệch quá 20% dự toán thì truy tầng sinh ra trước khi đổi cấu hình: hệ số nhảy là lỗi tầng ảnh mốc hoặc prompt; credit vượt do thoại dài hơn animatic là lỗi tầng kịch bản. Ba, KPI đỏ hai tuần liền thì mở thí nghiệm quy trình hai tuần, mỗi lần một thay đổi; hết hạn phải có kết luận, dù là "trả về như cũ".

Họp khép lại bằng biên bản ba dòng — quyết định, người nhận, ngày rà soát — ghi vào Defect hoặc Approval của sổ cái, đúng quy tắc mở lock phải ghi lý do vào audit trail của Chương 8. Khi ba đường cong chạy ổn định vài tuần, bạn có thứ không bảng giá nào thay được: dữ liệu chi phí và thời gian thật của chính đội mình — nguyên liệu để Chương 19 tính bước nào đáng tự động hóa trước và đầu tư hòa vốn ở đâu.

### Tóm tắt chương

Chi phí một tập tính từ bốn số: số shot, giây trên mỗi shot, hệ số tạo lại và đơn giá mỗi giây — bảng 18.1 chạy phép nhân đó qua bảy đường đi, từ khoảng 3 USD một tập đến khoảng 69 USD (đơn giá tại thời điểm tháng 11/2026). Ba cấu hình tháng — 35–45, 110–140, 450–650 USD — khác nhau ở số đường video song song, với dải 10–35, 25–70, 40–120 USD phần mềm mỗi tập; mức cân bằng là lựa chọn đề nghị cho một dự án series điển hình. Chi phí mỗi phút dùng được chia tử số đó cho số phút sống sót sau QC ba cổng, cho dải 4–48 USD. Nhịp sản xuất chỉ nên nói bằng khoảng có điều kiện — 1–2 ngày-công một tập khi mới, 0,5–1 ngày-công khi thành thạo — với sáu điều kiện quyết định vị trí của bạn. KPI từng vai đo thẳng từ sổ cái, mỗi chỉ số gắn một quyết định, đỏ hai tuần thì thí nghiệm quy trình hai tuần; họp lỗi tuần đọc ba đường cong vận hành trong 5 phút cuối — cách đo nằm ở mục 17.3, dữ liệu là đầu vào của bài toán tự động hóa ở chương sau.

### Nguồn chương

- [S1] Kling AI — trang gói thành viên (niêm yết Standard/Pro/Premier, quyền thương mại từ Standard) — https://kling.ai/app/membership/membership-plan (truy cập 28/11/2026)
- [S2] iimagined — Kling AI Pricing (bảng credit VIDEO 3.0, 1 USD = 66 credit, chính sách hết hạn, gói Ultra 159,99 USD) — https://iimagined.ai/blog/kling-ai-pricing (truy cập 28/11/2026)
- [S3] useapi.net — tài liệu API đối tác Kling LipSync (5 giây = 5 credit, 10 giây = 10 credit, ≈ 1 credit/giây; chưa xác nhận trực tiếp trên trang chính thức Kling) — https://useapi.net (truy cập 29/11/2026)
- [S4] Kling AI — Kling VIDEO 3.0 user guide (âm thanh native, danh sách ngôn ngữ hỗ trợ) — https://kling.ai/quickstart/klingai-video-3-model-user-guide (truy cập 28/11/2026)
- [S5] Genie Artificiel — giá API Kling 3.0 theo giây — https://www.genie-artificiel.com/en/ai-tools/kling/ (truy cập 27/11/2026)
- [S6] Jutsu Studio — so sánh giá Seedance 1.0 Pro theo nhà bán (BytePlus, WaveSpeed) — https://jutsustudio.com/video-api-pricing/seedance-1-0-pro/ (truy cập 28/11/2026)
- [S7] AI Video APIs — giá chính thức BytePlus Seedance 1.0 Pro (0,0515 USD/giây 720p; 0,122 USD/giây 1080p) — https://aivideoapis.com/models/seedance-1.0-pro/ (truy cập 27/11/2026)
- [S8] Modellix — giá Seedream 4.0 (0,03 USD/ảnh, lỗi không tính tiền) — https://www.modellix.ai/blog/seedream-4-0-price (truy cập 26/08/2026)
- [S9] InferenceHub — Google Flow Pricing 2026 (gói Google AI, credit, 50 credit/ngày, thất bại không trừ, lịch rút Veo Fast/Quality 05/12/2026) — https://inferencehub.org/blog/google-flow-pricing-2026 (truy cập 28/11/2026)
- [S10] ToyboxAI — bảng credit Veo 3.1 theo mô hình — https://toyboxai.net/models/veo-3-1-pricing (truy cập 28/11/2026)
- [S11] ElevenLabs — Pricing (Free/Starter/Creator/Pro/Scale, giấy phép thương mại từ Starter) — https://elevenlabs.io/pricing (truy cập 28/11/2026)
- [S12] Gravity Fast — ElevenLabs Pricing Explained (1 credit/ký tự TTS) — https://gravity.fast/blog/elevenlabs-pricing-explained/ (truy cập 19/11/2026)
- [S13] Ranthis — kiểm thử ElevenLabs với tiếng Việt, giá API Eleven v4 (0,08 USD/1.000 ký tự) — https://ranthis.com/articles/elevenlabs-vietnamese (truy cập 28/11/2026)
- [S14] Vidu — Pricing (gói Standard/Premium/Ultimate, chế độ Off-Peak 20–200 video/ngày) — https://www.vidu.com/pricing (truy cập 28/11/2026)
- [S15] Runway — Pricing (Standard/Pro/Max, upscale 4K không giới hạn ở Max) — https://runway.com/pricing (truy cập 28/11/2026)
- [S16] CapCut — Pricing (Pro 19,99 USD/tháng, AI credit, giá Seedance 2.0 Mini trong CapCut) — https://www.capcut.com/pricing/ (truy cập 28/11/2026)
- [S17] Zadilog — giá CapCut Pro theo vùng (Philippines 7,53 USD; Anh 28,85 USD) — https://zadilog.com/blog/capcut-pro-subscription-price (truy cập 27/11/2026)
- [S18] Topaz Labs — Pricing (Video 299 USD/năm) — https://www.topazlabs.com/pricing (truy cập 28/11/2026)
- [S19] Whizi — giá API Kling 4.0 và dòng thời gian ngừng hoạt động của Sora — https://whizi.io/resources/sora-pricing/ (truy cập 28/11/2026)
- [S20] OpenAI — Sora is here (trạng thái Sora 2, ngày đóng app và API) — https://openai.com/index/sora-is-here/ (truy cập 28/11/2026)
- [S21] Invideo — How to Make an AI Micro-Drama (case 10 tập/3 ngày/3 người; hệ số 3–4 shot; Dashverse; kế hoạch pilot 8–12 tuần) — https://invideo.io/blog/how-to-make-ai-micro-drama/ (truy cập 15/07/2026)
- [S22] Lollipop Drama — Traditional vs AI Short Drama Production Cost (150–600 USD/series; 7–11 giờ công/tập) — https://www.lollipop.im/blog/traditional-vs-ai-short-drama-production-cost/ (truy cập 09/09/2026)
- [S23] GraphicCardPrices — Wan 2.2 GPU requirements (24 GB VRAM, 9 phút/clip 5 giây 720p trên RTX 4090) — https://graphiccardprices.com/guides/wan-2-2-gpu-requirements/ (truy cập 28/11/2026)
- [S24] RunPod — Pricing (RTX 4090 0,34 USD Community / 0,89 USD Secure mỗi giờ; A100 1,19–2,19 USD/giờ; trang cập nhật 26/11/2026) — https://www.runpod.io/pricing (truy cập 29/11/2026)
- [S25] Exchangerates.org.uk — tỷ giá USD/VND 2026 (1 USD ≈ 25.800 VND) — https://www.exchangerates.org.uk/USD-VND-spot-exchange-rates-history-2026.html (truy cập 28/11/2026)
- [S26] BBC News tiếng Trung — phóng sự "AI剧组" (5 người 60 tập 6 ngày; 抽卡师; khoảng 1.000 lần sinh cho 100 cảnh) — https://www.bbc.com/zhongwen/articles/c0ey9jyw37po/simp (truy cập 29/11/2026)
- [S27] 21st Century Business Herald (21世纪经济报道) — hiệu ứng 80/20 phim AI — https://www.21jingji.com/article/20261103/herald/fc71709499dfd7ed054cf81b09a0b20a.html (truy cập 29/11/2026)
- [S28] China News Service (中国青年报) — số liệu phim AI nửa đầu 2026; 100 cảnh dùng được cần khoảng 1.000 lần sinh — https://www.chinanews.com.cn/sh/2026/11-24/10736833.shtml (truy cập 29/11/2026)
- [S29] Sina Tech (TechWeb) — workflow 6 bước "AI剧组" với thư viện tài sản — https://finance.sina.com.cn/tech/roll/2026-10-20/doc-inivwuic7778151.shtml (truy cập 29/11/2026)
- [S30] 长江日报 qua chính quyền Vũ Hán — 即梦 khoảng 1 tệ/giây video — https://www.wuhan.gov.cn/sy/whyw/202603/t20260314_2739895.shtml (truy cập 29/11/2026)
- [S31] Phoenix/九派 — 泡炮影业 40–50 bộ/tháng với 70–80 người; chi phí tính toán 800–2.000 tệ/tập — https://feng.ifeng.com/c/8xo3EcVmUJV (truy cập 29/11/2026)
- [S33] Huxiu (虎嗅) — mô hình "AI工厂" của 酱油动漫 (500 người, một bộ manju mỗi ngày) — https://m.huxiu.com/article/4811537.html (truy cập 29/11/2026)
- [S34] Kling AI — Kling VIDEO 4.0 user guide (10 credit/giây ở 720p, 15 ở 1080p, luôn kèm âm thanh; phát hành 15/10/2026) — https://kling.ai/quickstart/kling-4-model-user-guide (truy cập 29/11/2026)
