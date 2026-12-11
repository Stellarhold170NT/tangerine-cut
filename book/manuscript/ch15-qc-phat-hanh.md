---
chapter: ch15
title: "GĐ8: QC ba cổng phát hành"
source_chapters: [ch15]
anchors: [S1, S2, S3, S4, S6, S7, S8, S9, S10, S11, S13, S14, S15, S16, S18, S19, S20, S21, S22]
review_after: 120d
---

# Chương 15. GĐ8: QC ba cổng phát hành

Một tập phim dựng xong chưa phải là một tập phim được phép ra mắt; câu hỏi còn lại là ai có quyền nói chữ "đủ", dựa trên căn cứ nào. Chương này tổ chức khâu kiểm soát thành ba cổng phát hành — kỹ thuật, kinh doanh–thẩm mỹ, quyền và tuân thủ — mỗi cổng một đơn vị đo, một người ký, một quy tắc chặn, kèm sổ lỗi và vòng nghiệm thu kinh doanh. Theo sơ đồ chín giai đoạn của Chương 8, đây là GĐ8, khép lại bằng GĐ9 phát hành.

## 15.1 Cổng 1 — kỹ thuật: checklist 60 điểm

Ngành phim gọi những mốc dừng bắt buộc như vậy là *quality gate* — cửa ải chất lượng có điều kiện vào rõ ràng và kết quả được ghi lại [S2]. Hai nguyên tắc truyền thống cần giữ nguyên: kiểm tra chạy trên bản xuất mã hóa cuối cùng (*encoded deliverable*), không chạy trên *timeline* dựng gốc, vì bản xuất tự sinh ra lỗi riêng như phụ đề lệch hay âm trễ [S1]; và lượt xem cuối phải diễn ra trên điện thoại thật, vì màn hình nhỏ phóng đại lỗi ánh sáng và che mất chữ nằm sai vị trí [S3].

Mỗi lỗi (*defect*) được phân theo *severity* — mức nghiêm trọng — thành ba mức mặc định: BLOCKER chặn phát hành cho tới khi sửa xong; MAJOR phải sửa trước khi giao bên kinh doanh, trừ khi Đạo diễn ký *wontfix* — chủ động không sửa — kèm lý do bằng văn bản; MINOR ghi nhận và dồn sửa theo lô. Ba mức nối thẳng vào bảng Defect và bốn trạng thái xử lý của sổ cái ở Chương 8. Mức nghiêm trọng không phải thuộc tính cố định của lỗi, mà là kết quả cân bốn yếu tố của Bảng 15.1; hiệu chỉnh — kèm lý do trong hàng Defect — chỉ Đạo diễn ký: một MAJOR rơi đúng hook có thể nâng xử như BLOCKER, một BLOCKER ở shot lẻ sửa được cục bộ có thể hạ xuống MINOR.

**Bảng 15.1 — Bốn yếu tố xếp mức severity (định hướng cho Bảng 15.1a–d)**

| Yếu tố | Đẩy mức lên | Giữ mức xuống |
|---------|-------------|----------------|
| Độ thấy được | Lỗi ở khung trung tâm, khuôn mặt, bàn tay hành động | Mép khung, người nền, tối nghĩa |
| Thời lượng | Lặp nhiều shot, cận mặt dài | Dưới một giây, một shot |
| Vai trò kịch bản | Hook, cú treo, đoạn trước paywall | Đoạn chuyển, không gắn beat |
| Khả năng sửa | Sinh lại cả chuỗi, đụng ảnh chuẩn | Vá được khi dựng (cắt, crop, màu) |

Hai điểm cho thấy cách tách mức: A7 — hướng nhìn đảo trong cặp shot – reverse-shot — mặc định BLOCKER vì người xem mất phương hướng tức thì; A8 — hướng nhìn lệch với đối tượng ngoài khung — biến thể mềm, mặc định MINOR vì thường ngắn, ngoài beat chính, vá được ở bàn dựng; cơ chế ấy giải thích mức MAJOR của lỗi hướng nhìn ở cảnh paywall trong Chương 8. Checklist gồm 60 điểm chia bốn nhóm: continuity nhân vật, bối cảnh, hình ảnh, âm thanh; phân bố 17 BLOCKER, 31 MAJOR, 12 MINOR. Trong đội ba người, biên tập viên tự chạy trước, kỹ sư prompt và asset rà chéo, Đạo diễn chốt — ba lượt review là ba tầng người trong một cổng, khác "QC ba lớp" ở Chương 2 (review nội bộ một khâu, vòng T1/T2) và khác ba cổng phát hành là ba cửa ải nối tiếp [S4]. Bài học xuyên suốt 60 điểm: nhất quán không phải tính năng mua được, mà là thói quen có danh sách để so [S5].

**Bảng 15.1a — Nhóm A: continuity nhân vật (15 điểm)**

| Mã | Điểm kiểm tra | Mức |
|----|----------------|------|
| A1 | Khuôn mặt khớp ảnh chuẩn (*anchor*) ở mọi shot | BLOCKER |
| A2 | Màu và độ dài tóc không đổi giữa hai shot liền | BLOCKER |
| A3 | Trang phục không đổi giữa các shot trong cùng cảnh | BLOCKER |
| A4 | Trang phục giữa các cảnh hợp dòng thời gian | MAJOR |
| A5 | Phụ kiện ký hiện đúng và ổn định | MAJOR |
| A6 | Vết thương, băng gạc khớp diễn biến truyện | MAJOR |
| A7 | Hướng nhìn khớp giữa cặp shot – reverse-shot | BLOCKER |
| A8 | Hướng nhìn khớp vị trí đối tượng ngoài khung | MINOR |
| A9 | Tuổi tác, dáng vẻ ổn định trong tập và giữa các tập | BLOCKER |
| A10 | Vóc dáng và tỷ lệ cơ thể nhất quán | MAJOR |
| A11 | Biểu cảm cuối shot nối được đầu shot sau | MAJOR |
| A12 | Tư thế, vị trí (đứng, ngồi, trái, phải) nhất quán | MAJOR |
| A13 | Đạo cụ cầm tay không tự biến mất | MAJOR |
| A14 | Nhiều nhân vật: không trộn đặc điểm giữa các người | BLOCKER |
| A15 | Nhân vật phụ, em bé không lớn đột ngột giữa cảnh | MAJOR |

**Bảng 15.1b — Nhóm B: continuity bối cảnh (15 điểm)**

| Mã | Điểm kiểm tra | Mức |
|----|----------------|------|
| B1 | Bối cảnh khớp ảnh chuẩn (*location plate*) đã khóa | MAJOR |
| B2 | Hướng cửa, cửa sổ, cầu thang nhất quán giữa các shot | MAJOR |
| B3 | Quy tắc 180 độ: trái – phải hai nhân vật không bị đảo | BLOCKER |
| B4 | Quy tắc 30 độ: hai shot liền cùng người khác góc đủ xa | MAJOR |
| B5 | Hướng và cường độ ánh sáng không đổi trong một cảnh | MAJOR |
| B6 | Giờ trong ngày nhất quán (đêm không thành trưa) | MAJOR |
| B7 | Thời tiết, mùa không nhảy giữa các shot liền | MINOR |
| B8 | Nội thất, vật trang trí không đổi vị trí | MINOR |
| B9 | Màn hình điện thoại, TV trong khung hiển thị hợp lý | MAJOR |
| B10 | Chữ trên biển hiệu trong khung không vô nghĩa quá rõ | MINOR |
| B11 | Tông màu nhất quán giữa các shot của một cảnh | MINOR |
| B12 | Kích thước vật thể đúng tỷ lệ với con người | MAJOR |
| B13 | Bóng đổ khớp nguồn sáng | MAJOR |
| B14 | Gương, mặt kính không phản chiếu lỗi | MINOR |
| B15 | Chuyển cảnh nối hợp lý (ra cửa tới đúng nơi) | MINOR |

**Bảng 15.1c — Nhóm C: hình ảnh (15 điểm)**

| Mã | Điểm kiểm tra | Mức |
|----|----------------|------|
| C1 | Bàn tay vùng nét: đủ ngón, khớp ngón, tự nhiên | BLOCKER |
| C2 | Khuôn mặt phụ, người nền không méo, không chớp lỗi | MAJOR |
| C3 | Răng, mắt, môi không lỗi ở cận cảnh | BLOCKER |
| C4 | Chuyển động máy mượt, không nhảy khung hình | MAJOR |
| C5 | Chi thể không dài ngắn đột ngột trong chuyển động | MAJOR |
| C6 | Đồ vật không biến dạng giữa các khung hình | BLOCKER |
| C7 | Không chữ vô nghĩa do AI nướng sẵn trong hình | MAJOR |
| C8 | Nền không nhấp nháy (*flicker*) giữa các khung hình | MAJOR |
| C9 | Độ nét, hạt ảnh nhất quán giữa các shot | MINOR |
| C10 | Không watermark hay logo của công cụ sinh | BLOCKER |
| C11 | Không viền, mép khung lạ, dấu vết công cụ | MAJOR |
| C12 | Cận mặt khi nói: khẩu hình không méo | BLOCKER |
| C13 | Nội dung chính nằm trong vùng an toàn trung tâm khung dọc | MAJOR |
| C14 | Phụ đề tối đa hai dòng, mỗi dòng khoảng 25 ký tự, đúng vị trí [S12] | MAJOR |
| C15 | Khung đầu làm được ảnh đại diện, đọc rõ khi thu nhỏ | MINOR |

**Bảng 15.1d — Nhóm D: âm thanh (15 điểm)**

| Mã | Điểm kiểm tra | Mức |
|----|----------------|------|
| D1 | Khẩu hình lệch không quá ngưỡng cảm nhận ở cận thoại | BLOCKER |
| D2 | Thời lượng thoại khớp cử động môi | BLOCKER |
| D3 | Giọng nhân vật cùng một preset qua mọi shot và tập | BLOCKER |
| D4 | Âm lượng thoại đều, không méo tiếng (*clipping*) | MAJOR |
| D5 | Độ lớn tổng đạt chuẩn phát của kênh đích | MAJOR |
| D6 | Nhạc nền không át lời thoại | MAJOR |
| D7 | Không tiếng lạ: tiếng máy, tiếng tách, artifact tổng hợp | MAJOR |
| D8 | Thanh điệu tiếng Việt đúng, không đổi nghĩa từ | BLOCKER |
| D9 | Nhịp nói tự nhiên, không căng hay gấp bất thường | MAJOR |
| D10 | Âm nền (*room tone*) liền mạch giữa các shot | MINOR |
| D11 | Chuyển tiếp âm giữa cảnh không cắt cụt đột ngột | MINOR |
| D12 | Hiệu ứng âm khớp hành động trên hình | MINOR |
| D13 | Không hai nguồn thoại chồng nhau | MAJOR |
| D14 | Kênh âm (mono/stereo) đúng chuẩn kênh đích | MAJOR |
| D15 | Phụ đề khớp chính xác nội dung và thời điểm thoại | BLOCKER |

Mọi lỗi ghi kèm *timecode* — "phút:giây:khuôn hình" chỉ đúng vị trí — cùng mức nghiêm trọng, người chịu trách nhiệm; sửa xong phải xuất lại và kiểm tra bản mới, vì bản vá có thể sinh lỗi ở chỗ khác [S1].

Năm ví dụ fail minh họa cho từng nhóm lỗi thường gặp khi sản xuất phim ngắn dọc. Một, ở cảnh cận nữ chính dỗ em bé qua ba shot liên tiếp, shot giữa bỗng ngắn tóc hơn vai vì lần sinh lại đổi *seed* — A2, trả về GĐ6 làm lại bằng ảnh chuẩn khóa (Chương 11). Hai, ở cảnh đối đầu kịch tính, cặp shot – reverse-shot đảo trái – phải khiến người xem tưởng hai nhân vật nhìn cùng một hướng — B3. Ba, ở cảnh tiệc tối, bàn tay cầm ly rượu trong insert có sáu ngón — insert là nơi mắt dừng nên C1 giữ BLOCKER, cùng lỗi ở người nền chỉ MAJOR. Bốn, câu thoại chỉnh sau khi GĐ5 khóa làm cận thoại lệch cử động môi — D1, gốc là mở khóa không qua ghi nhận đổi. Năm, bản xuất đúng 1080x1920 nhưng phụ đề sát mép trên, bị thanh trạng thái che nửa — C13, chỉ lộ khi xem trên máy thật.

## 15.2 Cổng 2 — kinh doanh–thẩm mỹ: rubric 10 tiêu chí

Cổng 1 đo lỗi; Cổng 2 đo trải nghiệm, câu hỏi khó hơn: người xem có trả tiền không. Bản dựng hết lỗi kỹ thuật vẫn có thể chán — kết cục phổ biến của phim AI, khi khoảng 80% phim AI Trung Quốc không có lãi theo khẩu giới ngành, 21jingji dẫn (11/2026) — ước tính, không phải thống kê kiểm toán — cái quyết định là kịch bản cùng độ căng cảm xúc [S6]. Nền tảng cũng không dễ dãi: tháng 5/2026, tỷ lệ phim AI qua duyệt ở Trung Quốc được ước tính dưới 30% [S7] — cổng nội bộ phải khắt khe hơn cổng nền tảng.

Công cụ là *rubric* — bảng tiêu chí chấm theo thang cố định. Mười tiêu chí phản chiếu cấu trúc thể loại ở Chương 2 và 3: hook 0–5 giây đầu phải hiểu được kể cả khi tắt tiếng, vì nhiều người xem tự động phát tắt âm [S8]; *cliffhanger* — cú treo cuối tập — cắt trước đáp án, xoay vòng bốn hình dạng: tiết lộ, đảo ngược, hạn chót, xâm nhập [S8]; phần thưởng nhỏ mỗi tập, lớn mỗi 3–5 tập, loại treo yếu nhất là giật gân giả [S9]; *paywall* — mốc khóa thu phí — thường rơi quanh tập 8–12, thông lệ quan sát chứ không phải quy tắc cứng: dao động theo nhịp truyện, có phim tới tập 15 [S10][S11]; treo mạnh nhất của khối đầu nằm ngay trước nó, mốc thật trên NetShort lệch nhau: tập 10/40 và 13/45 [S13][S14]. Cơ chế này quyết định tiền: khoảng ba phần tư doanh thu ngành phim ngắn dọc ngoài Trung Quốc đến từ người xem nhắc trả tiền sau các tập miễn phí [S15].

**Bảng 15.2 — Rubric Cổng 2 (mỗi tiêu chí chấm 1–5; điểm 5 là mức dưới đây)**

| Tiêu chí | Điểm 5 trông như thế nào |
|-----------|---------------------------|
| 1. Hook 0–5 giây | Xung đột và cược hiện ra ngay, hiểu được khi tắt tiếng |
| 2. Khung hình đầu | Tự giải thích được tình huống mà không cần thoại |
| 3. Nhịp leo thang | Không đoạn chết; cú ngoặt rơi quanh 60% thời lượng |
| 4. Cliffhanger | Cắt trước đáp án; hình dạng xoay vòng, không lặp liên tiếp |
| 5. Diễn xuất cảm xúc | Cận cảm xúc có sức nặng; không "mặt phẳng" kiểu máy móc |
| 6. Khẩu hình tại cận thoại | Đủ tin để mắt không chú ý ra ngoài truyện |
| 7. Payoff theo mùa | Nhỏ mỗi tập, lớn mỗi 3–5 tập; không dùng giật gân giả |
| 8. Vị trí paywall | Cliffhanger mạnh nhất của khối nằm ngay trước mốc khóa |
| 9. Nhịp cắt | Phục vụ beat cảm xúc; cận cảm xúc được giữ đủ lâu |
| 10. Tổng thể "phim thật" | Trong 30 giây đầu, người xem không nghĩ "đây là phim AI" |

Quy ước chấm — khởi đầu sẽ tinh chỉnh theo pilot, không phải chuẩn ngành: Đạo diễn AI chủ trì, biên tập viên tự chấm trước một lượt [S4]; tổng 50 điểm. Ngưỡng *giao kinh doanh*: từ 35 điểm, không tiêu chí nào dưới 2, bản dựng vào vòng nghiệm thu ở mục 15.5. Ngưỡng *chạy quảng cáo*: từ 42 điểm, riêng tiêu chí 1 và 10 đạt từ 4 — cao hơn vì kinh tế: quảng cáo trả tiền cho sự chú ý của người lạ, người xem trong app sẵn có bối cảnh để tha thứ. Rubric không thay phán quyết: đạt 38 điểm mà tiêu chí 1 chỉ được 2 vẫn bị trả về, vì hook yếu thì mọi điểm khác vô nghĩa. Cổng 2 chỉ có hai phán quyết: giao đi, hoặc làm lại.

## 15.3 Cổng 3 — quyền và tuân thủ: người ký riêng, thiếu bằng chứng là chặn

Cổng 3 không chấm điểm; nguyên tắc là ký trên bằng chứng, không ký trên cảm tính — chữ "đạt" là chữ ký đặt cạnh tập hồ sơ gồm LicenseRecord (nguồn quyền từng đầu vào) và Approval (ai duyệt, khi nào, duyệt gì) của sổ cái Chương 8 [S16]. Bằng chứng phủ năm lớp. Kịch bản: đầu vào thuộc một trong ba nhánh quyền của Chương 7; hồ sơ *clean-room* kèm ngày tháng, người thực hiện — đúng giới hạn Chương 7 đã chỉ: khi nhiệm vụ là phân tích phim gốc, mọi thành viên đều có "tiếp cận", nên clean-room chỉ mua được hồ sơ chứng minh nỗ lực độc lập, không mua sự vô tội; đầu vào Nhánh A — quay màn hình để phân tích nội bộ — không bao giờ thành asset, vì ToS NetShort cấp phép chỉ cho dùng cá nhân phi thương mại (§5.1), cấm phái sinh và công khai (§11.2), cấm kiếm tiền (§9.2), tải xuống không tạo quyền sở hữu (§6.2) [S16] — sách khuyến nghị mặc định Nhánh B, nguồn có quyền. Hình ảnh: công cụ có quyền thương mại đầu ra, ghi ModelSnapshot, không watermark sót — C10 chính là yêu cầu pháp lý. Giọng: dịch vụ cho phép dùng thương mại; mô phỏng giọng người thật cần đồng thuận bằng văn bản. Nhạc, hiệu ứng: từng bản có giấy phép thương mại. Nhân dạng: không khuôn mặt nào làm khán giả nhận ra người thật cụ thể — giá khoảng 1.000 tệ giới ngành Trung Quốc trả để "nắn" khuôn mặt người thật vào phim AI cho thấy quyền hình ảnh có giá thật [S7].

Bằng chứng quyền gắn với *disclosure* — nghĩa vụ công bố nội dung do AI tạo. Kênh quốc tế: TikTok bắt buộc gắn nhãn nội dung do AI tạo hoặc chỉnh sửa đáng kể nếu hiện cảnh, người trông như thật; không nhãn có thể bị xoá, hạn chế hoặc TikTok tự gắn; Meta, YouTube tương tự (Chương 7) [S18]. Kênh Việt Nam, từ 2026, đây là luật: Điều 11 Luật Trí tuệ nhân tạo 134/2025/QH15 (hiệu lực 01/3/2026) bắt buộc đánh dấu kỹ thuật máy đọc được cho âm thanh, hình ảnh, video do AI tạo và gắn nhãn hiển thị khi mô phỏng người thật, tái hiện sự kiện thực; Nghị định 142/2026/NĐ-CP quy định cách gắn — với phim, nhãn ở đầu/cuối phim, danh đề hoặc mô tả — kèm bốn trường hợp miễn [S21][S22]. Kênh Trung Quốc lên một bậc: mọi micro-drama phải hiện số giấy phép hoặc mã đăng ký ở đầu tập theo NRTA, và dạng hoạt hình — nơi AI dùng nhiều nhất — bắt buộc duyệt trước khi phát [S19][S20]. Lớp cuối là chuẩn kênh: Cổng 3 ký trên từng *DistributionVersion* — bản xuất cho từng kênh với thông số, phụ đề, nhãn AI, tên file riêng — không ký trên một bản master rồi tin mọi kênh giống nhau.

Người ký Cổng 3 phải khác người duyệt thẩm mỹ ở Cổng 2, vì hai cổng đặt hai câu hỏi không thể lẫn: "phim có hay không" và "mọi khung hình, mọi giây âm thanh có thuộc quyền của mình không". Đội ba người phân vai này cho kỹ sư prompt và asset — người nắm LicenseRecord — với quy tắc điểm nghi ngờ leo lên Đạo diễn quyết (Chương 8); khi đội mở rộng, vai này nên tách thành người chuyên trách tuân thủ.

Quy tắc cứng nhất của chương nằm ở Cổng 3, khác bản chất với Cổng 1: một lỗi quyền và tuân thủ chặn phát hành bất kể hai cổng trước đạt bao nhiêu — thiếu giấy phép một bản nhạc nền là chặn dù Cổng 2 đạt 50/50. Ở Cổng 1, BLOCKER còn bốn yếu tố để cân; ở Cổng 3 không có wontfix, vì quyền không có mức độ — có giấy phép hoặc không. Đắt mà đáng: tiền quảng cáo đã tiêu cho tập bị gỡ không lấy lại được; ở Việt Nam, vi phạm quảng cáo trên mạng bị bắt buộc gỡ chậm nhất 24 giờ theo Điều 23 Luật Quảng cáo (Luật 75/2025/QH15, hiệu lực 01/01/2026; chi tiết Nghị định 342/2025/NĐ-CP) [S23][S24], cùng nghĩa vụ thuế trên doanh thu quảng cáo (Chương 17, 19); khiếu nại có thể kéo gỡ cả kênh. DMCA của NetShort và chính sách TikTok tồn tại để bên có quyền dùng, không phải để đo may rủi [S16]. Cổng 3 đắt giấy tờ, nhưng rẻ nhất tính theo rủi ro mỗi giờ làm việc.

## 15.4 Sổ lỗi và họp lỗi tuần

*Defect log* — sổ lỗi — là bảng Defect của sổ cái: mỗi lỗi một hàng, gồm mô tả, mức BLOCKER/MAJOR/MINOR, vị trí (shot, timecode), người gánh và trạng thái. Bốn trạng thái chạy vòng đời của một lỗi: *open* (mới ghi, chưa ai nhận), *in-review* (đang xử lý), *resolved* (đã sửa, được người ghi xác nhận), *wontfix* (chủ động không sửa). Hai quy tắc quyền lực nằm trên bảng: chỉ Đạo diễn được đóng wontfix và bắt buộc ghi lý do; mở lại một asset hoặc prompt đã khóa phải ghi lý do vào *audit trail* — dòng vết ghi lại ai làm gì, khi nào [S5].

Họp lỗi tuần 30 phút đọc từ dữ liệu, không kể chuyện: trạng thái nằm trong bảng nên cuộc họp bắt đầu bằng lọc, không bằng trí nhớ. Năm mục cố định. Một, đếm defect theo giai đoạn sinh ra — shot, prompt, ảnh chuẩn, dựng — để thấy công đoạn nào đang rỉ. Hai, xác định ba lỗi lặp nhiều nhất trong tuần. Ba, quy tắc nuôi checklist: lỗi lặp từ lần thứ hai thành một điểm mới của 60 điểm hoặc làm chặt một điểm cũ; checklist là tài liệu sống, theo tinh thần "version everything, delete nothing" — giữ cả bản hỏng vì nó cho biết mô hình hiểu sai gì [S5]. Bốn, đọc danh sách wontfix đang mở. Năm, chi phí sửa — số lần sinh lại và giờ người — là đầu vào cho chỉ số vận hành ở Chương 17–18.

Quy mô lọc không nhỏ: theo kinh nghiệm báo chí Trung Quốc dẫn, hệ số hao hụt phổ biến là 4–10 lần sinh cho một cảnh dùng được (tính đến 2026); mức khoảng 1.000 lần sinh cho 100 cảnh thuộc nhóm chất lượng cao, không phải mặt bằng chung [S17] — phần lớn công sức của xưởng nằm ở việc loại bỏ, và sổ lỗi là nơi tổ chức công sức đó. Ai phát hiện lỗi cũng ghi trực tiếp được; lỗi không ghi sẽ quay lại lúc đắt nhất.

## 15.5 Vòng nghiệm thu bên kinh doanh

Cổng 2 là giá sàn nội bộ; nghiệm thu bên kinh doanh là phép thử thị trường, vì người nắm dữ liệu nền tảng không ở trong đội ba người. Đây không phải họp trình chiếu mà là một luồng công việc có quy ước.

Luồng gồm năm bước. Một, đội gửi bản dựng đã đạt Cổng 1 và Cổng 2, kèm một trang ghi chú beat — tập này móc gì, treo gì, paywall ở đâu. Hai, bên kinh doanh xem trên điện thoại thật, định dạng dọc; xem trên máy tính cho phán quyết lệch về chữ, khuôn mặt, nhịp. Ba, quy ước quan trọng nhất: mô tả vấn đề, không mô tả cách sửa — "giây 34, bé quay đầu về phía cửa trong khi giọng nói gọi nó về phía ban công" dùng được, "shot này làm lại đi" không: cùng một triệu chứng có thể sinh từ ảnh chuẩn (GĐ3a–b), prompt shot (GĐ6) hoặc dựng (GĐ7) — tầng người góp ý không nhìn thấy. Bốn, đội xếp từng góp ý thành hàng Defect kèm timecode hoặc ghi nhận dạng gợi ý; quyền quyết sửa ở tầng nào thuộc về đội sản xuất. Năm, tối đa hai vòng nghiệm thu cho một tập, vòng thứ ba chỉ dành cho BLOCKER phát hiện mới — mùa phim dài hàng chục tập (hai phim mẫu dài 40 và 45 tập [S13][S14]) không sống sót qua nghiệm thu vô hạn.

Nghiệm thu đạt, ba mốc chốt lại: vòng nghiệm thu ghi thành bản Approval trong sổ cái; Cổng 3 ký trên từng DistributionVersion cuối cùng; GĐ9 bắt đầu — upload theo kênh, đặt lịch phát, gắn nhãn AI theo đúng quy định từng kênh, và từ đây mọi con số người xem chảy về Chương 17. Chương 16 sẽ đi trọn đường này trên một tập thật, với mọi lỗi thật của nó.

### Tóm tắt chương

Ba cổng phát hành nối tiếp, mỗi cổng một đơn vị đo và người ký. Cổng 1 chạy checklist 60 điểm với 17 BLOCKER, 31 MAJOR, 12 MINOR; mức nghiêm trọng xếp lại theo bốn yếu tố: độ thấy được, thời lượng, vai trò kịch bản, khả năng sửa không vỡ continuity. Cổng 2 chấm rubric 10 tiêu chí: 35/50 để giao kinh doanh, 42/50 với hook đạt 4 để cắt quảng cáo. Cổng 3 ký trên bằng chứng quyền của năm lớp thành phần và nhãn AI từng kênh — ở Việt Nam là Điều 11 Luật AI 134/2025/QH15 và Nghị định 142/2026/NĐ-CP — không có wontfix. Mọi lỗi vào sổ defect bốn trạng thái, nuôi checklist qua họp tuần 30 phút, vì lọc là công đoạn thật: 4–10 lần sinh cho một cảnh dùng được, nhóm chất lượng cao tới khoảng 1.000 lần/100 cảnh. Nghiệm thu kinh doanh: mô tả vấn đề, không mô tả cách sửa, tối đa hai vòng. Ba cổng ký xong, tập phim mới có căn cứ bước vào GĐ9.

### Nguồn chương

- [S1] Cinema Marketplace — The AI Filmmaking Workflow (QC bốn lượt trên bản xuất mã hóa) — https://cinemamarketplace.com/learn/ai-filmmaking-workflow (truy cập 29/11/2026)
- [S2] Arctic7 — Film Production Quality Assurance: quality gates — https://www.arctic7.com/post/film-production-quality-assurance (truy cập 29/11/2026)
- [S3] Dramaloft — The Vertical Drama Format: A Simple Technical Reference (1080x1920, vùng an toàn, loudness) — https://creators.dramaloft.com/blog/vertical-drama-format-technical-guide (truy cập 29/11/2026)
- [S4] CGWire — Stages of an Animation Production (vòng review T1/T2 ba lớp) — https://blog.cg-wire.com/stages-of-an-animation-production-or-how-to-better-anticipate-problems (truy cập 29/11/2026)
- [S5] DEV Community — Keeping the Same Character Across AI Video Shots: A Short-Drama Workflow — https://dev.to/xinyue_zhan_35ea4c0965196/keeping-the-same-character-across-ai-video-shots-a-short-drama-workflow-o97 (truy cập 29/11/2026)
- [S6] 21世纪经济报道 — Hiệu ứng 80/20 phim AI (khẩu giới ngành, 11/2026), "AI味" — https://www.21jingji.com/article/20261103/herald/fc71709499dfd7ed054cf81b09a0b20a.html (truy cập 29/11/2026)
- [S7] BBC Chinese — Báo cáo ngành phim AI Trung Quốc (duyệt dưới 30% tháng 5/2026; giá khuôn mặt người thật 1.000 tệ) — https://www.bbc.com/zhongwen/articles/c0ey9jyw37po/simp (truy cập 29/11/2026)
- [S8] Screenweaver — Short Drama Episode Structure: Hook, Turn, Cliffhanger — https://www.screenweaver.ai/blog/short-drama-episode-structure (truy cập 29/11/2026)
- [S9] Maosika — Vertical Short Drama Script Handbook (payoff nhỏ mỗi tập, lớn 3–5 tập; giật gân giả) — https://www.maosika.com/blog/vertical-short-drama-script-handbook-2 (truy cập 29/11/2026)
- [S10] Morphic — Microdrama Script Structure & Cliffhanger Formula (paywall tập 8–15) — https://morphic.com/resources/guides/filmmakers/microdrama-script-structure (truy cập 29/11/2026)
- [S11] OpenMicrodrama — How to Write a Micro Drama Script (paywall trước cú twist mạnh nhất) — https://openmicrodrama.com/guides/writing-a-micro-drama-script (truy cập 29/11/2026)
- [S12] BBC — Subtitle Guidelines (khung dọc 9:16: tối đa 3 dòng, ~25 ký tự/dòng; thông lệ 2 dòng) — https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles (truy cập 29/11/2026)
- [S13] NetShort — trang phim The Secret Behind the Family Portrait (khóa từ tập 10/40) — https://netshort.com/episode/the-secret-behind-the-family-portrait-2114669608288645121 (truy cập 29/11/2026)
- [S14] NetShort — trang phim Double-marked: Luna's Revenge (khóa từ tập 13/45) — https://netshort.com/episode/double-marked-lunas-revenge-2097996304681058306 (truy cập 29/11/2026)
- [S15] Business Insider — Micro-dramas: ReelShort, DramaBox and a billion-dollar business (khoảng 75% doanh thu từ paywall) — https://www.businessinsider.com/micro-dramas-reelshort-dramabox-billion-dollar-business-in-us-2025-9 (truy cập 29/11/2026)
- [S16] NetShort — User Agreement cập nhật 21/6/2024 (§5.1 dùng cá nhân phi thương mại; §6.2 tải không tạo sở hữu; §9.2 cấm kiếm tiền; §10 DMCA; §11.2 cấm phái sinh/công khai) — https://netshort.com/agreement/1?modelsType=0&language=en_US (truy cập 29/11/2026)
- [S17] 中国青年报 qua China News — 27,5 vạn/36,7 vạn phim AI nửa đầu 2026; hệ số 4–10 lần sinh cho một cảnh dùng được — https://www.chinanews.com.cn/sh/2026/11-24/10736833.shtml (truy cập 29/11/2026)
- [S18] Character App — Are Vertical Dramas Made With AI (nhãn AI của TikTok cho nội dung trông như thật) — https://www.character.app/guides/are-vertical-dramas-made-with-ai (truy cập 29/11/2026)
- [S19] NRTA — Thông báo số 35 về quản lý micro-drama (mã đăng ký hiện đầu tập) — https://www.nrta.gov.cn/art/2025/2/5/art_113_70148.html (truy cập 29/11/2026)
- [S20] Global Times — Quản lý micro-drama dạng hoạt hình (AI), duyệt trước khi phát, 9/2025 — https://www.globaltimes.cn/page/202509/1343070.shtml (truy cập 29/11/2026)
- [S21] Luật Trí tuệ nhân tạo số 134/2025/QH15 (Điều 11: đánh dấu kỹ thuật, nhãn hiển thị nội dung AI) — https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Luat-Tri-tue-nhan-tao-2025-so-134-2025-QH15-679013.aspx (truy cập 29/11/2026)
- [S22] Nghị định 142/2026/NĐ-CP hướng dẫn Luật Trí tuệ nhân tạo (Điều 17–18: cách gắn nhãn; bốn trường hợp miễn) — https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Nghi-dinh-142-2026-ND-CP-huong-dan-Luat-Tri-tue-nhan-tao-696080.aspx (truy cập 29/11/2026)
- [S23] Luật số 75/2025/QH15 sửa đổi Luật Quảng cáo (Điều 23: quảng cáo trên mạng, gỡ vi phạm 24 giờ, thuế) — https://thuvienphapluat.vn/chinh-sach-phap-luat-moi/vn/ho-tro-phap-luat/chinh-sach-moi/88658/quy-dinh-ve-quang-cao-tren-mang-tu-01-01-2026 (truy cập 29/11/2026)
- [S24] Nghị định 342/2025/NĐ-CP quy định chi tiết Luật Quảng cáo (hiệu lực 15/02/2026) — https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-342-2025-nd-cp-468584.htm (truy cập 29/11/2026)
