---
chapter: ch21
title: "Bộ checklist in được"
source_chapters: [ch21]
anchors: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24]
review_after: 120d
---

# Chương 21. Bộ checklist in được

Kỷ luật chất lượng của cuốn sách — ba cổng phát hành (kỹ thuật, kinh doanh–thẩm mỹ, quyền và tuân thủ), sổ lỗi, hồ sơ bằng chứng quyền — chỉ có giá trị khi nằm trong tầm tay lúc đang làm việc. Chương này gom chúng thành năm biểu mẫu in được: QC một trang 20 điểm chặn, QC 60 điểm đầy đủ, biểu mẫu go/no-go từng phim, LicenseRecord rút gọn và generate log rút gọn. Mã lỗi trùng khớp với Chương 7, 8 và 15, nên mỗi dòng không đạt đều trỏ ngược được tới quy trình sửa nó.

## 21.1 Ba quy tắc dùng chung

Cả năm biểu mẫu chia ba quy tắc. Thứ nhất, ghi bối cảnh trước khi chấm: tên phim, số tập, người chấm, ngày — trang chấm không rõ nguồn gốc chỉ là giấy vụn. Thứ hai, chấm trên đúng thứ bản dựng: điểm kỹ thuật chạy trên bản xuất mã hóa cuối cùng (*encoded deliverable* — file đã nén sẵn để phát), không chạy trên *timeline* dựng gốc, vì bản xuất tự sinh lỗi riêng [S1]; lượt xem cuối trên điện thoại thật, vì màn hình nhỏ phóng đại mọi lỗi [S2]. Thứ ba, checklist là tài liệu sống: điểm hỏng lặp lại từ lần thứ hai trong họp lỗi tuần thành điểm mới hoặc chặt hơn; cả cuốn sách chỉ giữ một bản 60 điểm, Chương 15 và chương này dùng chung, sửa một nơi. Phân vai: biên tập viên tự chấm lượt một, kỹ sư rà chéo lượt hai, Đạo diễn chốt — ba lượt chấm nằm trong một cổng, không phải "QC ba lớp" của studio hoạt hình (Chương 2) cũng không phải ba cổng phát hành nối tiếp nhau ở Chương 15 [S3]. Mỗi điểm hỏng thành một hàng bảng Defect với *timecode* — địa chỉ phút:giây chỉ vị trí trong tập — kèm mức nghiêm trọng (*severity*): BLOCKER chặn phát hành tuyệt đối, MAJOR phải sửa hoặc được Đạo diễn ký *wontfix* kèm lý do, MINOR dồn sửa theo lô.

## 21.2 Biểu mẫu một — QC một trang: 20 điểm chặn

QC một trang phục vụ rà nhanh giữa chừng và lượt chốt khi không đủ thời gian chạy đủ 60 điểm. Cách chọn 20 điểm được công bố rõ để ai hỏi cũng trả lời được: đây là 20 lỗi chặn phát hành thường gặp nhất, lấy theo quy tắc — trọn bộ 17 BLOCKER của Cổng 1 (không lấy mẫu, chỉ viết gọn từ mục 21.3) cộng ba điểm có sức chặn của hai cổng còn lại: một điểm kinh doanh, hai điểm pháp lý. Quy tắc dùng: một điểm hỏng là dừng, không "tạm ổn", không "sửa sau", vì cả hai mươi điểm đều thuộc loại lỗi đắt nhất khi phát hiện sau khi phát hành. Ba điểm G: G1 lấy theo tiêu chí 1 của Cổng 2 — móc câu mở màn (*hook*) 0–5 giây hiện diện và hiểu được kể cả khi tắt tiếng [S6]; G2, G3 là hồ sơ quyền và nhãn AI của Cổng 3.

**Bảng 21.1 — QC một trang: 20 điểm chặn phát hành**

| Điểm | Nội dung kiểm tra | Cổng |
|---|---|---|
| A1 | Khuôn mặt khớp ảnh chuẩn (*anchor*) mọi shot | 1 |
| A2 | Tóc không đổi màu, độ dài giữa hai shot liền | 1 |
| A3 | Trang phục không đổi giữa các shot cùng cảnh | 1 |
| A7 | Hướng nhìn khớp cặp shot – reverse-shot | 1 |
| A9 | Tuổi tác, dáng vẻ ổn định trong và giữa các tập | 1 |
| A14 | Nhiều nhân vật không trộn đặc điểm | 1 |
| B3 | Quy tắc 180 độ không bị đảo | 1 |
| C1 | Bàn tay vùng nét đủ ngón, tự nhiên | 1 |
| C3 | Răng, mắt, môi không lỗi ở cận cảnh | 1 |
| C6 | Đồ vật không biến dạng giữa các khung hình | 1 |
| C10 | Không watermark, logo công cụ sót | 1 |
| C12 | Cận mặt khi nói: khẩu hình không méo | 1 |
| D1 | Khẩu hình lệch không quá ngưỡng cảm nhận | 1 |
| D2 | Thời lượng thoại khớp cử động môi | 1 |
| D3 | Giọng cùng một preset qua mọi shot và tập | 1 |
| D8 | Thanh điệu tiếng Việt đúng, không đổi nghĩa | 1 |
| D15 | Phụ đề khớp nội dung và thời điểm thoại | 1 |
| G1 | Hook 0–5 giây hiện diện, hiểu khi tắt tiếng | 2 |
| G2 | LicenseRecord đầy đủ cho mọi đầu vào | 3 |
| G3 | Nhãn AI đúng chuẩn kênh — quốc tế và Việt Nam; bản xuất đúng thông số kênh | 3 |

## 21.3 Biểu mẫu hai — QC 60 điểm đầy đủ của Cổng 1

Bốn bảng dưới đây chép nguyên bộ 60 điểm của Chương 15, mức từng điểm giữ nguyên theo Bảng 15.1a–d: 15 điểm mỗi nhóm — continuity nhân vật, continuity bối cảnh, hình ảnh, âm thanh — phân bố 17 BLOCKER, 31 MAJOR, 12 MINOR. Mọi dòng không đạt vào bảng Defect kèm timecode; sửa xong phải xuất lại và chấm lại bản mới, vì bản vá có thể sinh lỗi chỗ khác [S1]. Cả 60 điểm phục vụ một bài học mà Chương 8 và 15 đã chứng minh bằng dữ liệu làm lại: bảng chỉ sống khi có sổ continuity và sổ lỗi để đối chiếu, không phải khi model tốt hơn [S4]. QC một trang ở mục 21.2 là bản lược cho lúc gấp; bản xuất xưởng thật luôn đi hết 60 điểm trên bản xuất chuẩn 9:16, 1080x1920, phụ đề tối đa hai dòng, mỗi dòng khoảng 25 ký tự [S2][S5].

**Bảng 21.2a — Nhóm A: continuity nhân vật (15 điểm)**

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

**Bảng 21.2b — Nhóm B: continuity bối cảnh (15 điểm)**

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

**Bảng 21.2c — Nhóm C: hình ảnh (15 điểm)**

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
| C14 | Phụ đề tối đa hai dòng, mỗi dòng khoảng 25 ký tự, đúng vị trí [S5] | MAJOR |
| C15 | Khung đầu làm được ảnh đại diện, đọc rõ khi thu nhỏ | MINOR |

**Bảng 21.2d — Nhóm D: âm thanh (15 điểm)**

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

## 21.4 Cổng 2 và Cổng 3 trên một trang

Cổng 2 chấm trải nghiệm bằng *rubric* — bảng tiêu chí theo thang cố định — với mười tiêu chí liệt kê ở Bảng 15.2: hook, khung hình đầu, nhịp leo thang, cliffhanger, diễn xuất cảm xúc, khẩu hình cận thoại, payoff theo mùa, vị trí paywall, nhịp cắt, tổng thể "phim thật". Mỗi tiêu chí chấm 1–5, tổng 50; ngưỡng giao kinh doanh nghiệm thu: từ 35 điểm, không tiêu chí nào dưới 2; ngưỡng cắt quảng cáo: từ 42 điểm, riêng tiêu chí 1 và 10 phải đạt từ 4. Cơ chế đằng sau phản chiếu cách thể loại kiếm tiền: *cliffhanger* — cú treo cuối tập — cắt trước đáp án [S6]; phần thưởng nhỏ mỗi tập, lớn mỗi 3–5 tập [S7]; mốc *paywall* — khóa thu phí, thường rơi quanh tập 8–12 và dao động theo nhịp truyện, có phim tới tập 15 — cần cú treo mạnh nhất đứng ngay trước [S8], vì khoảng ba phần tư doanh thu ngành ngoài Trung Quốc đến từ người xem được nhắc trả tiền sau tập miễn phí [S9].

Cổng 3 không chấm điểm; người ký đặt chữ "đạt" cạnh tập hồ sơ, dòng thiếu bằng chứng là BLOCKER chặn phát hành bất kể điểm hai cổng trước. Bảng 21.4 phủ năm lớp thành phần cộng hai lớp phát hành; dòng kịch bản phải chứng minh đầu vào không vi phạm điều khoản của nền tảng nguồn: ToS NetShort (cập nhật 21/06/2024) chỉ cấp giấy phép cho mục đích cá nhân phi thương mại (§5.1), cấm tạo phái sinh và công khai (§11.2), cấm kiếm tiền (§9.2), và tải xuống không tạo quyền sở hữu (§6.2) — vì vậy đầu vào Nhánh A, quay màn hình chỉ để phân tích nội bộ, không bao giờ thành asset; rủi ro còn lại thuộc người dùng, nên sách khuyến nghị mặc định Nhánh B, nguồn có quyền. Hồ sơ clean-room phải kèm giới hạn của nó: chỉ mua được chứng minh nỗ lực độc lập, không mua sự vô tội (mục 7.2.3) [S12]. Vào thị trường Trung Quốc, nhãn AI là nghĩa vụ pháp luật: nhãn rõ ràng ở khung hình đầu (chữ cao ít nhất 5% cạnh ngắn, hiện ít nhất 2 giây) kèm nhãn ngầm trong siêu dữ liệu [S15][S16], và số đăng ký hiện đầu phim [S15]. Ở Việt Nam, cùng lớp nghĩa vụ đã thành luật: Điều 11 Luật Trí tuệ nhân tạo số 134/2025/QH15 (hiệu lực 01/3/2026) bắt buộc đánh dấu kỹ thuật máy đọc được cho nội dung AI tạo và gắn nhãn hiển thị khi nội dung mô phỏng người thật — phim nghệ thuật gắn ở đầu, cuối, danh đề hoặc mô tả — chi tiết Nghị định 142/2026/NĐ-CP [S21][S22]; quảng cáo vi phạm bị bắt buộc gỡ chậm nhất 24 giờ theo Điều 23 Luật Quảng cáo (Luật số 75/2025/QH15, hiệu lực 01/01/2026; chi tiết Nghị định 342/2025/NĐ-CP), kèm nghĩa vụ kê khai và nộp thuế trên doanh thu quảng cáo — quy trình vận hành ở Chương 17 và 19 [S23][S24].

**Bảng 21.4 — Cổng 3: bảy dòng bằng chứng trước khi ký**

| Dòng | Bằng chứng phải có |
|---|---|
| 1. Kịch bản | Nhánh quyền chốt bằng văn bản: B — nguồn có quyền (mặc định) hoặc C — nguyên bản; Nhánh A chỉ ghi "nghiên cứu nội bộ — không phát hành", không thành asset; hợp đồng giấy phép có ngày, hoặc hồ sơ clean-room kèm giới hạn của nó (mục 7.2.3) |
| 2. Hình ảnh | Model có quyền thương mại đầu ra, ghi ModelSnapshot có ngày tại thời điểm dùng; không watermark, không mặt người thật, không nhân vật có bản quyền |
| 3. Giọng | Dịch vụ cho phép dùng thương mại tại thời điểm dùng; giọng nhân bản có đồng thuận văn bản |
| 4. Nhạc, hiệu ứng | Giấy phép thương mại riêng cho phim và quảng cáo; không dào từ phim mẫu |
| 5. Nhân dạng | Không khuôn mặt nhận ra người thật cụ thể |
| 6. Disclosure AI | Nhãn AI đủ theo kênh: TikTok gỡ nội dung thiếu nhãn [S13]; YouTube kê khai khi sửa đáng kể [S14]; Việt Nam: Điều 11 Luật AI 134/2025/QH15 — đánh dấu kỹ thuật cộng nhãn hiển thị — chi tiết Nghị định 142/2026/NĐ-CP [S21][S22] |
| 7. Chuẩn kênh | DistributionVersion đúng thông số; vào Trung Quốc: mã đăng ký đầu tập [S15]; ở Việt Nam: sẵn hồ sơ gỡ vi phạm quảng cáo trong 24 giờ theo Điều 23 Luật 75/2025/QH15 và Nghị định 342/2025/NĐ-CP [S23][S24] |

## 21.5 Biểu mẫu ba — go/no-go từng phim

Go/no-go là quyết định lặp lại: trước khi mở phim, sau khi cảnh chủ lực thử xong, trước mỗi mùa. Biểu mẫu gốc bảy mục nằm ở Chương 3; bảng dưới in lại dạng điền được với ví dụ theo pilot Chương 16. Theo quy tắc cảnh chủ lực (*hero scene* — cảnh khó nhất quyết định chất lượng cả phim) của Chương 8 và 16, ngân sách thử đặt theo cảnh: một *vòng* là một lần dựng prompt cho toàn bộ shot của cảnh cộng một lượt sinh video mỗi shot (quy ước Chương 3), trần ba vòng, mỗi shot tối đa sáu take — pilot chốt trần sáu take mỗi shot mỗi vòng; chưa đạt ngưỡng thì đổi phương án hoặc đổi phim, vì kết quả cảnh ấy quyết định số phận cả phim. Đạo diễn AI và chủ đầu tư ký; quyết định ghi vào sổ cái.

**Bảng 21.5 — Biểu mẫu go/no-go từng phim (ví dụ theo pilot Chương 16; in trắng để dùng)**

| Phần | Trường | Ghi |
|---|---|---|
| A. Quyền | Tên phim — archetype tham chiếu | "Cô dâu và Vua Thú" — Giả tưởng cung đình |
| A. Quyền | Nhánh quyền, giấy tờ | B — giấy phép chuyển thể văn bản; dự phòng C |
| A. Quyền | Vân tay cần tẩy (Bảng 7.1); rủi ro bản quyền / quảng cáo | Thấp / Thấp |
| B. Cảnh chủ lực | Hero scene đã chọn | Cảnh 2 "Ngai và vết sẹo" |
| B. Cảnh chủ lực | Ba vòng thử: lần sinh — kết quả — đạt ngưỡng chưa | Trần 6 take/shot/vòng; 3 vòng trần |
| B. Cảnh chủ lực | Ba vòng không đạt: phương án | Đổi ảnh mốc / góc / tách shot / đổi phim |
| C. Thẩm định | Tập thử chấm Cổng 2; LicenseRecord đủ | Điền; Có / Chưa |
| C. Thẩm định | Quyền thương mại giọng, nhạc, model tại thời điểm dùng | Có / Chưa |
| D. Quyết định | GO / NO-GO / CẦN THÊM PHÂN TÍCH — người ký, ngày | Đạo diễn AI + chủ đầu tư |

Bốn tình huống cấm ký GO: nhánh quyền chưa chốt bằng văn bản; phim rủi ro bản quyền cao chưa có phương án tẩy từng vân tay, vì trình tự và chi tiết gốc là phần được bảo hộ chắc nhất [S10][S11]; cảnh chủ lực chết sau ba vòng thử; thiếu quyền thương mại của giọng, nhạc hoặc model tại thời điểm dùng. NO-GO có lý do viết ra còn giá trị hơn một GO cảm tính; đổi phương án rồi chấm lại là thủ tục bình thường. Trạng thái thứ ba — CẦN THÊM PHÂN TÍCH — không phải cách né quyết định: nó ghi đúng mục thông tin còn thiếu, vị trí của các dự án còn thiếu dữ liệu thẩm định trước khi sản xuất (Chương 3).

## 21.6 Biểu mẫu bốn — LicenseRecord rút gọn

Quy tắc cứng nhất của Chương 7 lặp lại đây: bằng chứng chỉ tạo được khi đang làm, không tạo được khi đã bị kiện; thiếu một dòng bản ghi quyền, Cổng 3 từ chối ký bất kể phim đẹp đến đâu. Biểu mẫu giữ nguyên các trường bắt buộc của bảng LicenseRecord (mục 7.2.4), co thành một hàng mỗi đầu vào — kịch bản, ảnh mốc, giọng, nhạc, model. Cột Con đường lấy đúng bốn giá trị của Chương 7: giấy phép, nguyên bản, clean-room, hoặc "nghiên cứu nội bộ — không phát hành"; đầu vào nhánh A chỉ đứng ở vế cuối, vì ToS NetShort không mở cho nó đường thành asset (mục 21.4). Hai tập quán: chụp lại trang điều khoản tại thời điểm mua để đính kèm, vì quyền thương mại đầu ra thay đổi theo thời gian; nếu đi clean-room, đính kèm bảng hàm và bảng trope trắng có ngày, người làm — và nhớ hồ sơ này chứng minh nỗ lực độc lập, không phải lá chắn vô tội (mục 7.2.3).

**Bảng 21.6 — LicenseRecord rút gọn: một hàng mỗi đầu vào (hai hàng đầu là ví dụ)**

| Mã | Loại đầu vào | Con đường | Bằng chứng kèm theo | Người làm | Người duyệt — ngày | Cam kết |
|---|---|---|---|---|---|---|
| SCR-E01 | Kịch bản tập 1 | Giấy phép (nhánh B — nguồn có quyền) | Hợp đồng chuyển thể văn bản; beat sheet 20/11/2026 | Kỹ sư | Đạo diễn — 25/11/2026 | Có |
| ANH-CHAR-BK01 | Ảnh mốc CHAR-BK01 | Nguyên bản | PromptVersion 12; ModelSnapshot 26/11/2026 | Kỹ sư | Đạo diễn — 26/11/2026 | Có |

Cột "Cam kết" là vế "đầu vào này không chứa nội dung gốc chưa được phép": ghi Không thì Cổng 3 không ký. Kỹ sư ghi, Đạo diễn kiểm.

## 21.7 Biểu mẫu năm — generate log rút gọn

Generate log là bảng GenerationRun co về một tờ — một hàng mỗi lần gọi mô hình, kể cả take hỏng; *take* là một lần sinh cho cùng một shot. Cột bám đúng lược đồ của Chương 8: model và phiên bản, seed, tham số, file kết quả, chi phí tín dụng, đánh giá keep/maybe/reject — cộng hai cột trỏ ngược Shot và PromptVersion. Nó phục vụ ba việc: tái lập kết quả đã duyệt nhờ cặp prompt và *seed* — số hạt ngẫu nhiên quyết định dáng kết quả; giữ nguyên thiết lập thì kết quả lặp lại được [S20]; tính chi phí thật trên mỗi giây dùng được, vì tín dụng take hỏng cũng là tiền thật; và nuôi checklist khi một kiểu hỏng lặp lại. Ngân sách thử theo shot: bốn đến sáu take rồi dừng để chọn, trần cứng sáu đến mười [S17]. Con số lọc đọc đúng mức của nó: hệ số hao hụt phổ biến là bốn đến mười lần sinh cho một cảnh dùng được (tính đến 2026), còn mức khoảng 1.000 lần sinh cho 100 cảnh thuộc nhóm chất lượng cao, không phải mặt bằng chung [S19]. Take hỏng vẫn giữ trong log, vì bản hỏng cho biết mô hình hiểu sai gì (Chương 8); cột đánh giá chỉ có ba nhãn keep/maybe/reject [S18].

**Bảng 21.7 — Generate log rút gọn: một hàng mỗi lần sinh (hai hàng đầu là ví dụ)**

| Run | Shot | Model — phiên bản | Prompt bản | Seed | Tham số | File kết quả | Credit | Đánh giá |
|---|---|---|---|---|---|---|---|---|
| G-023 | C2-S07 | theo ModelSnapshot 26/11/2026 | 12 | 872641 | 720p, 5 giây | c2_s07_take3.mp4 | 30 | keep |
| G-024 | C2-S07 | theo ModelSnapshot 26/11/2026 | 12 | 872642 | 720p, 5 giây | c2_s07_take4.mp4 | 30 | reject — tay sai |

Cột "Model — phiên bản" trỏ tới bản ghi ModelSnapshot có ngày, vì model và giá thay đổi liên tục; cột "Prompt bản" trỏ tới PromptVersion, vốn chỉ phụ thêm (*append-only*). Trong ví dụ trên, một clip 5 giây tốn 5 × 6 = 30 credit theo đơn giá Kling 3.0, 720p không tiếng — 6 credit/giây — ghi trong ModelSnapshot ngày 26/11/2026; đổi model là đổi đơn giá, nên cột Credit chỉ đọc được cùng cột Model. Lip-sync là một lượt gọi mô hình riêng nên cũng nhận một hàng trong log, với đơn giá riêng: tại thời điểm tháng 11/2026, Kling tính khoảng một credit mỗi giây — con số chỉ xác nhận qua tài liệu API đối tác (Chương 20) — thấp hơn nhiều lần so với 6–15 credit mỗi giây của sinh video, vì công cụ chỉ tái tạo vùng miệng trên clip đã có (Chương 12). Ba số đọc cuối tuần — tổng lần sinh, hệ số retry — số lượt sinh chia số shot giữ được (Chương 3) — và credit tiêu là dòng GĐ6 của biểu mẫu điền sau pilot ở mục 16.7, đầu vào của bài toán chi phí ở Chương 18. Với năm biểu mẫu này, phần tham chiếu hàng ngày của cuốn sách khép lại; phần kết và lộ trình chín mươi ngày sẽ ghép chúng thành nhịp làm việc của tuần đầu tiên.

### Tóm tắt chương

Chương này nén kỷ luật chất lượng của cuốn sách thành năm biểu mẫu in được, dùng chung ba quy tắc về bối cảnh chấm, bản dựng chấm và tài liệu sống. QC một trang gồm 20 điểm chặn lấy theo quy tắc được công bố — trọn bộ 17 BLOCKER của Cổng 1 cộng ba điểm chặn của hai cổng còn lại — với quy tắc một điểm hỏng là dừng. QC 60 điểm chia bốn nhóm theo phân bố 17 BLOCKER, 31 MAJOR, 12 MINOR, mọi dòng hỏng vào bảng Defect kèm timecode. Cổng 2 chấm rubric 10 tiêu chí (ngưỡng 35/50 giao kinh doanh, 42/50 cắt quảng cáo); Cổng 3 ký trên bảy dòng bằng chứng — kịch bản theo nhánh quyền với Nhánh B làm mặc định, nhãn AI theo từng kênh, ở Việt Nam theo Điều 11 Luật AI 134/2025/QH15 và Nghị định 142/2026/NĐ-CP — dòng thiếu là BLOCKER. Biểu mẫu go/no-go chốt số phận từng phim sau cảnh chủ lực với bốn tình huống cấm ký GO; LicenseRecord rút gọn giữ nguyên quy tắc thiếu dòng bản ghi quyền là không phát hành; generate log ghi một hàng mỗi lần sinh, kể cả hỏng, để tái lập kết quả và tính chi phí thật.

### Nguồn chương

[S1] Cinema Marketplace — The AI Filmmaking Workflow — https://cinemamarketplace.com/learn/ai-filmmaking-workflow (truy cập 29/11/2026)
[S2] Dramaloft — The Vertical Drama Format: A Simple Technical Reference — https://creators.dramaloft.com/blog/vertical-drama-format-technical-guide (truy cập 29/11/2026)
[S3] CGWire — Stages of an Animation Production — https://blog.cg-wire.com/stages-of-an-animation-production-or-how-to-better-anticipate-problems (truy cập 29/11/2026)
[S4] DEV Community — Keeping the Same Character Across AI Video Shots — https://dev.to/xinyue_zhan_35ea4c0965196/keeping-the-same-character-across-ai-video-shots-a-short-drama-workflow-o97 (truy cập 29/11/2026)
[S5] BBC — Subtitle Guidelines (khung dọc 9:16: tối đa 3 dòng, khoảng 25 ký tự/dòng; thông lệ 2 dòng) — https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles (truy cập 29/11/2026)
[S6] Screenweaver — Short Drama Episode Structure — https://www.screenweaver.ai/blog/short-drama-episode-structure (truy cập 29/11/2026)
[S7] Maosika — Vertical Short Drama Script Handbook — https://www.maosika.com/blog/vertical-short-drama-script-handbook-2 (truy cập 29/11/2026)
[S8] Morphic — Microdrama Script Structure & Cliffhanger Formula (paywall quanh tập 8–12, dao động theo nhịp truyện, có phim tới tập 15) — https://morphic.com/resources/guides/filmmakers/microdrama-script-structure (truy cập 29/11/2026)
[S9] Business Insider — Micro-dramas: ReelShort, DramaBox and a billion-dollar business — https://www.businessinsider.com/micro-dramas-reelshort-dramabox-billion-dollar-business-in-us-2025-9 (truy cập 29/11/2026)
[S10] CourtListener — Metcalf v. Bochco, 292 F.3d 667 (9th Cir. 2002) — https://www.courtlistener.com/opinion/7105824/metcalf-v-bochco/ (truy cập 29/11/2026)
[S11] US Copyright Office — Circular 14 — https://www.copyright.gov/circs/circ14.pdf (truy cập 29/11/2026)
[S12] NetShort — User Agreement cập nhật 21/06/2024 (§5.1 dùng cá nhân phi thương mại; §6.2 tải xuống không tạo sở hữu; §9.2 cấm kiếm tiền; §11.2 cấm phái sinh/công khai) — https://netshort.com/agreement/1?modelsType=0&language=en_US (truy cập 29/11/2026)
[S13] TikTok Support — Yêu cầu về nội dung do AI tạo — https://www.tiktok.com/support/faq_detail?id=7636670084747893268 (truy cập 29/11/2026)
[S14] YouTube Blog — Improving AI labels for viewers and creators — https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators (truy cập 29/11/2026)
[S15] NRTA — Thông báo về quản lý micro-drama — https://www.nrta.gov.cn/art/2025/2/5/art_113_70148.html (truy cập 29/11/2026)
[S16] GB 45438-2025 — Tiêu chuẩn quốc gia về gắn nhãn nội dung AI — http://kjs.customs.gov.cn/kjs/fileDir/resource/cms/article/2596230/6906637/2025122418290565612.pdf (truy cập 29/11/2026)
[S17] Orelon — Short Film Production With AI — https://orelon.ai/blog/ai-short-film-production-workflow (truy cập 29/11/2026)
[S18] Domer AI — From Script to Shot List: AI Video Pre-Production Workflow — https://domer.io/blog/ai-video-script-to-shot-list-preproduction-workflow (truy cập 29/11/2026)
[S19] 中国青年报 qua China News — hệ số hao hụt phổ biến 4–10 lần sinh cho một cảnh dùng được; mức 1.000 lần/100 cảnh thuộc nhóm chất lượng cao — https://www.chinanews.com.cn/sh/2026/11-24/10736833.shtml (truy cập 29/11/2026)
[S20] Vidu Platform Docs — Reference to Video — https://platform.vidu.cn/docs/reference-to-video (truy cập 29/11/2026)
[S21] Luật Trí tuệ nhân tạo số 134/2025/QH15 (Điều 11: đánh dấu kỹ thuật, nhãn hiển thị nội dung AI; hiệu lực 01/3/2026) — https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Luat-Tri-tue-nhan-tao-2025-so-134-2025-QH15-679013.aspx (truy cập 29/11/2026)
[S22] Nghị định 142/2026/NĐ-CP hướng dẫn Luật Trí tuệ nhân tạo (Điều 17–18: cách gắn nhãn; bốn trường hợp miễn) — https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Nghi-dinh-142-2026-ND-CP-huong-dan-Luat-Tri-tue-nhan-tao-696080.aspx (truy cập 29/11/2026)
[S23] Luật số 75/2025/QH15 sửa đổi Luật Quảng cáo (Điều 23: quảng cáo trên mạng, gỡ vi phạm 24 giờ, nghĩa vụ thuế) — https://thuvienphapluat.vn/chinh-sach-phap-luat-moi/vn/ho-tro-phap-luat/chinh-sach-moi/88658/quy-dinh-ve-quang-cao-tren-mang-tu-01-01-2026 (truy cập 29/11/2026)
[S24] Nghị định 342/2025/NĐ-CP quy định chi tiết Luật Quảng cáo (hiệu lực 15/02/2026) — https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-342-2025-nd-cp-468584.htm (truy cập 29/11/2026)
