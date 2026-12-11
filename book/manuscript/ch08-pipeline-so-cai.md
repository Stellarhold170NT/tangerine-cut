---
chapter: ch08
title: "Pipeline chín giai đoạn và sổ cái dữ liệu"
source_chapters: [ch08]
anchors: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24]
review_after: 180d
---

# Chương 8. Pipeline chín giai đoạn và sổ cái dữ liệu

Bảy chương tiếp theo sẽ đi sâu vào từng khâu, nhưng trước hết bạn cần một bản đồ toàn cảnh: quy trình chín giai đoạn áp dụng cho một dự án sản xuất phim ngắn dọc AI, cách một đội sản xuất ba vai chia nhau giữ từng giai đoạn, và cuốn sổ cái dữ liệu ghi lại mọi quyết định. Kinh nghiệm thực tế cho thấy một đội làm phim AI bế tắc thường không phải vì thiếu công cụ, mà vì thiếu trật tự: ai quyết định gì, khi nào được chuyển sang khâu sau, và dữ liệu nằm ở đâu để tìm lại được. Kết thúc chương này, bạn đọc được sơ đồ quy trình của chính mình, biết ai giao gì cho ai, và hiểu vì sao một bảng tính gọn gàng hôm nay quyết định nền tảng tự động của ngày mai.

## 8.1 Bản đồ chín giai đoạn: từ tập gốc đến bản phát hành

Nguyên lý của *pipeline* — dây chuyền sản xuất — gói trong một câu: mỗi giai đoạn chỉ đóng một loại quyết định, và sai sót phải bị bắt ở nơi nó còn rẻ. Nghề hoạt hình đã trả giá đủ nhiều để khẳng định quy luật "mỗi công đoạn nhân lên chi phí của một thay đổi đưa ra ở công đoạn trước": sửa nhịp ở animatic chỉ là kéo một đoạn trong phần mềm dựng, còn cùng thay đổi đó sau khâu ánh sáng đòi hỏi render lại và xáo trộn lịch trình [S1]. Các hướng dẫn làm phim bằng AI hiện nay đã chuyển nguyên lý này thành chuỗi cửa ải có khóa: khóa kịch bản, khóa thiết kế, khóa animatic, sinh tài sản, sinh shot, khóa hình, hoàn thiện âm thanh, kiểm soát chất lượng (*quality control*, QC) và bàn giao — mỗi cửa ải có một người chịu trách nhiệm duyệt, kể cả khi đó là cùng một người đạo diễn [S2].

Quy trình chuẩn của dự án bám đúng khung đó, khác ở hai điểm. Thứ nhất, khâu Animatic và khóa nhịp được tách thành giai đoạn độc lập thứ tư, đứng trước khâu giọng nói, vì sinh video là khâu đắt nhất trong chuỗi: mọi quyết định về nhịp và thời lượng phải chốt xong trước khi tín dụng đầu tiên bị đốt cho một clip. Thứ hai, QC không phải một khâu duy nhất mà tổ chức thành ba cổng phát hành ký duyệt riêng — Cổng 1 kỹ thuật, Cổng 2 kinh doanh–thẩm mỹ, Cổng 3 quyền và tuân thủ (*rights-compliance*) — vì với các dự án chuyển thể hoặc sản xuất thương mại, rủi ro pháp lý cần người chịu trách nhiệm riêng, không gộp vào duyệt thẩm mỹ. Tên gọi cần tách bạch: "ba cổng phát hành" là khung kiểm soát trước khi ra mắt của quy trình AI, còn "QC ba lớp" là cấu trúc review nội bộ của studio hoạt hình (Chương 2).

Dòng chảy chín giai đoạn (GĐ là viết tắt của "giai đoạn") nối tiếp nhau như sau:

1. **GĐ1 Phân tích tập gốc** — đọc và tách cấu trúc nguồn đầu vào.
2. **GĐ2 Kịch bản mới** — chuyển thể chức năng và lập shot list.
3. **GĐ3 Sinh ảnh và khóa nhất quán (bible)** — gồm hai bước 3a sinh ảnh và 3b khóa nhất quán.
4. **GĐ4 Animatic & khóa nhịp** — dựng nháp bằng ảnh tĩnh và thoại thô để chốt thời lượng.
5. **GĐ5 Giọng & thoại** — casting giọng, thu hoặc sinh TTS, khóa AudioTake.
6. **GĐ6 Sinh shot** — sinh clip từng shot và ghi generate log.
7. **GĐ7 Dựng & hậu kỳ** — dựng timeline, nối âm, phụ đề, nhạc nền và đạt picture lock.
8. **GĐ8 QC ba cổng phát hành** — kiểm tra kỹ thuật, thẩm mỹ–kinh doanh và quyền–tuân thủ.
9. **GĐ9 Phát hành** — xuất bản theo từng kênh và lưu trữ gói phân phối.

Đếm luôn là chín, không phải mười: trong GĐ3, công việc chia hai bước — 3a sinh ảnh và 3b khóa nhất quán (Chương 10–11) — cùng phục vụ một quyết định duy nhất, "bộ ảnh gốc đáng tin"; 3b là bước của GĐ3, không phải giai đoạn riêng — đây là quy ước đếm xuyên suốt.

Bảng 8.1. Quy cách chín giai đoạn

| Giai đoạn | Đầu vào | Đầu ra | Chủ trì | Tiêu chí hoàn thành |
|---|---|---|---|---|
| GĐ1 Phân tích tập gốc | Nguồn thuộc nhánh quyền A/B/C (Chương 7) | Beat sheet; bảng phân cảnh–shot; ghi chú "bẫy cảnh" | Đạo diễn AI | Được người thứ hai đọc chéo; nhánh quyền đã ghi vào LicenseRecord |
| GĐ2 Kịch bản mới | Beat sheet; quy tắc chuyển thể Chương 7 | Kịch bản đánh số cảnh; shot list cột chuẩn; khung continuity bible | Đạo diễn AI | Thoại khớp tốc độ nói; đã xử lý "bẫy cảnh"; kịch bản locked |
| GĐ3 Sinh ảnh và khóa nhất quán (bible) — 3a sinh ảnh, 3b khóa nhất quán | Character bible; mô tả bối cảnh | 3a: character sheet 3–4 góc cùng cận mặt; location plate (ảnh nền tĩnh) từng bối cảnh; bảng màu–ánh sáng. 3b: ảnh mốc qua ngưỡng nhất quán, chuyển locked (Chương 11) | Kỹ sư prompt & asset | Mỗi nhân vật, bối cảnh có ảnh mốc approved (đạo diễn AI ký), lưu kèm ID và prompt gốc |
| GĐ4 Animatic & khóa nhịp | Ảnh mốc; thoại thô | Animatic trên timeline; thời lượng chốt từng shot | Đạo diễn AI | Tổng thời lượng 1–3 phút; hook 0–5 giây; cliffhanger đúng mốc; thời lượng từng shot chốt |
| GĐ5 Giọng & thoại | Kịch bản locked; casting giọng | File giọng gắn số shot; giọng chốt từng nhân vật | Kỹ sư prompt & asset | Mỗi câu thoại có một bản ghi trong bảng AudioTake; chất giọng nhất quán giữa các câu |
| GĐ6 Sinh shot | Ảnh mốc; file giọng; shot list | Clip từng shot; generate log đầy đủ | Kỹ sư prompt & asset | Mỗi shot có một take được duyệt hoặc chuyển sang dự phòng reshoot |
| GĐ7 Dựng & hậu kỳ | Clip đã duyệt; giọng; nhạc | Bản dựng hoàn chỉnh kèm phụ đề, nhạc | Biên tập viên | Nhịp khớp animatic; phụ đề trong vùng an toàn; bản dựng đạt picture lock |
| GĐ8 QC — ba cổng phát hành | Bản dựng đã khóa hình | Báo cáo QC; defect log; ba chữ ký | Biên tập viên; Đạo diễn AI; Kỹ sư prompt & asset (Cổng 1/2/3) | Không còn lỗi BLOCKER; ba cổng đều ký |
| GĐ9 Phát hành | Bản dựng đạt QC; bằng chứng quyền | DistributionVersion cho từng kênh; gói quảng cáo | Biên tập viên; Đạo diễn AI chốt | Đúng thông số kênh; nhãn disclosure AI đủ; bằng chứng quyền lưu trữ đủ |

Đọc bảng theo chiều dọc sẽ thấy các giai đoạn "khóa nhau": đầu ra của giai đoạn trên là đầu vào bắt buộc của giai đoạn dưới, một đầu ra trống nghĩa là giai đoạn dưới không được khởi động. Đặt mốc duyệt như vậy chính là khung cổng kiểm soát chất lượng (*quality gate*) chuẩn công nghiệp: mỗi gate đứng trước một cam kết tốn kém, có điều kiện vào và kết quả được ghi lại [S3]. Mỗi đầu ra trong cột "Đầu ra" cũng là một dòng dữ liệu trong sổ cái ở 8.3 — chất keo của cả quy trình.

Tiêu chí "nhãn disclosure AI đủ" và đầu ra "gói quảng cáo" của GĐ9 không phải quy tắc nội bộ mà chạm nghĩa vụ luật định: khung pháp lý Việt Nam áp dụng cho nội dung AI hiện gồm bốn văn bản, gọn thành hai cặp. Cặp nhãn AI — Điều 11 Luật Trí tuệ nhân tạo số 134/2025/QH15 (hiệu lực 01/3/2026) bắt buộc nội dung do AI tạo ra mang đánh dấu kỹ thuật máy đọc được và nhãn hiển thị khi mô phỏng người thật; Nghị định 142/2026/NĐ-CP (30/04/2026) quy định chi tiết cách gắn nhãn tại Điều 17–18 [S23]. Cặp quảng cáo — Điều 23 của Luật Quảng cáo sửa đổi bởi Luật số 75/2025/QH15 (hiệu lực 01/01/2026) điều chỉnh quảng cáo trên mạng, nơi mọi video quảng bá dẫn về paywall đều chạm tới, kèm nghĩa vụ dấu hiệu nhận diện, kê khai thuế và gỡ vi phạm trong 24 giờ; Nghị định 342/2025/NĐ-CP (hiệu lực 15/02/2026) hướng dẫn thi hành [S24]. Cổng 3 kiểm hai cặp này trên bản ghi của sổ cái; điều khoản từng văn bản và cách áp dụng cho ba nhánh quyền, Chương 7 trình bày đầy đủ.

Vài giai đoạn cần lời giải thêm. GĐ1 không phải "xem phim chép lại": nguồn đầu vào phải thuộc một trong ba nhánh quyền của Chương 7. Nhánh A — nghiên cứu nội bộ: bản thu màn hình chỉ để nắm nhịp truyện, không đưa nội dung gốc vào sản phẩm; chẳng hạn theo ToS của NetShort [S22] (bản kiểm tra 29/11/2026), điều khoản không cấm tên riêng việc quay màn hình, nhưng chỉ cấp giấy phép cá nhân phi thương mại (§5.1), cấm phái sinh và công khai (§11.2), cấm kiếm tiền (§9.2), và tải xuống không tạo quyền sở hữu (§6.2) — rủi ro còn lại thuộc người dùng, nên đội sản xuất mặc định dùng nhánh B. Nhánh B — nguồn có quyền: kịch bản hoặc beat sheet từ đối tác bản quyền kèm giấy phép văn bản — con đường chính của dự án. Nhánh C — nguyên bản: chỉ học cấu trúc, viết mới hoàn toàn theo thủ tục phòng sạch (*clean-room*) của Chương 7; hồ sơ sạch nhưng giá trị chứng minh có giới hạn (mục 7.2.3). Từ GĐ3 trở đi, pipeline chỉ tiêu thụ đầu vào nhánh B hoặc C (quy tắc khoá của Chương 9).

GĐ3 chạy thành hai bước. Bước 3a sinh ảnh dựng *bible* — bộ ảnh gốc thống nhất của mọi thứ: mỗi nhân vật một *character sheet* ba–bốn góc sạch kèm một cận mặt, sinh trong một ảnh duy nhất nền xám trung tính, vì nhồi nhiều ô nhỏ phản tác dụng khi model hạ độ phân giải ảnh nguồn [S4]. Bước 3b khóa nhất quán rà năm loại trôi, khóa phiên bản từng ảnh mốc theo Chương 11; chỉ ảnh mốc approved mới được nạp vào GĐ4 và GĐ6. GĐ4 làm việc của *animatic* trong nghề hoạt hình — còn gọi là *leica*: các khung tĩnh ghép trên *timeline*, tính thời gian, ghép thoại nháp, chưa có chuyển động, nhằm duyệt nhịp trước khi sản xuất thật [S5]. Đây là điểm tách riêng của quy trình so với phần lớn hướng dẫn trên mạng: thể loại quy ước tập 1–2 phút như ReelShort [S6], một tập 90 giây chỉ vừa một ham muốn, một trở ngại và một cú ngoặt (Chương 2), dải nhịp cắt 2–5 giây một shot — animatic cho thấy ngay nếu tập bị quá đầy, mà chưa tốn đồng nào vào video. Cổng này cũng chốt cấu trúc cảm xúc: *hook* — móc câu mở màn — trong 0–5 giây đầu, cú ngoặt quanh 60% thời lượng, *cliffhanger* cắt trước khi câu hỏi được trả lời [S7]. GĐ5 khóa thoại trước khi vào sinh hình có khẩu hình, vì đổi lời sau này đồng nghĩa làm lại toàn bộ phần khớp môi [S8]. GĐ7 kết thúc bằng *picture lock* — mốc bản dựng được duyệt, từ đó mọi hậu kỳ làm trên hình đã khóa [S9]. GĐ9 xuất theo từng kênh ở khung 9:16, 1080×1920, nội dung quan trọng nằm trong vùng an toàn 3/4 trung tâm [S10]; mỗi kênh một bản DistributionVersion vì nhãn AI và thông số kỹ thuật của từng nền tảng khác nhau. Ở thị trường Việt Nam, nhãn này là nghĩa vụ pháp lý theo Điều 11 Luật Trí tuệ nhân tạo 134/2025/QH15 và Nghị định 142/2026/NĐ-CP [S23] — chi tiết ở Chương 7.

### Dự phòng reshoot: quy tắc được thiết kế, không phải sự cố

*Reshoot* (quay lại — với phim AI nghĩa là sinh lại một shot) là tỷ lệ tất yếu của sản xuất, nên quy trình đặt nó thành lớp ngân sách có quy tắc, không xử lý như sự cố. Trật tự xử lý khi một shot hỏng gồm ba bước. Thứ nhất, chẩn đoán tầng lỗi: mô hình, prompt, hay ảnh mốc; nguyên tắc của người làm phim dài hơi là "quyết định tất cả trước khi sinh, lưu thành dữ liệu, và chỉnh trên ảnh rẻ — không chỉnh trên video đắt" [S11]. Thứ hai, nếu diễn xuất đúng nhưng nhân vật trôi nhẹ, dùng *restyle* — "nhuộm lại" video có sẵn hoặc thay nhân vật bằng công cụ kiểu Wan2.2 Animate — để giữ nguyên diễn xuất, rẻ hơn sinh lại từ đầu [S12]. Thứ ba, chỉ khi mọi lớp trên hết đường, shot mới được sinh lại; nếu phải sinh lại, gần như luôn phải quay về viết lại cảnh ở GĐ2 trước (cây quyết định chi tiết ở Chương 13).

Ngân sách thử theo shot đặt bằng số *take* — số lần sinh cho cùng một shot. Thực hành phổ biến: sinh 4–6 take rồi dừng, xem như *contact sheet* (bảng ảnh dàn ra để chọn), vì chọn giữa các take có sẵn nhanh hơn mô tả một take tốt hơn; trần cứng thường 6–10 take, hỏng quá trần nghĩa là vấn đề nằm ở ý niệm của shot — hãy đơn giản hóa nó [S13]. Trên nền đó, đội sản xuất thêm điều kiện dừng theo cảnh chủ lực (*hero scene* — cảnh khó nhất quyết định chất lượng cả phim): sau ba vòng thử không đạt ngưỡng thì đổi phương án — đổi ảnh mốc, đổi prompt, hoặc thay cảnh — thay vì đốt tiếp tín dụng; kết quả hero scene quyết định go/no-go của cả phim. Đây là quy tắc nội bộ của quy trình, sẽ đối chiếu với pilot thật ở Chương 16.

Cuối cùng, mọi lần sinh — kể cả hỏng — phải ghi vào bảng GenerationRun và Defect của sổ cái. Người làm phim AI khuyên "version everything, delete nothing": bản render hỏng tài liệu hóa mô hình hiểu sai gì, và đôi khi thành *insert* dùng được sau này [S14]. Tỷ lệ reshoot chỉ đo được khi dữ liệu có chỗ ở; đó là một trong những lý do bảng này tồn tại.

## 8.2 Ba vai, chín giai đoạn

Năm chức danh điện ảnh truyền thống — đạo diễn (*director*), giám sát hình ảnh (*director of photography*), giám sát kịch bản (*script supervisor*), biên tập viên (*editor*), chỉnh màu (*colorist*) — không biến mất trong đội sản xuất ba vai; chúng bị gộp lại. Điều cần giữ là trách nhiệm vẫn tách bạch trên giấy: mỗi loại lỗi có một chủ sở hữu được ghi tên, dù vai bị gộp [S15][S3]. Bảng 8.2 thể hiện phân bổ.

Bảng 8.2. Phân vai đội sản xuất trên chín giai đoạn

| Vai | Kế thừa chức danh | Chủ trì | Hỗ trợ | Tài sản nắm trong sổ cái |
|---|---|---|---|---|
| Đạo diễn AI | Director | GĐ1, GĐ2, GĐ4; Cổng 2; chốt GĐ9 | Duyệt casting ảnh (3a) và ký duyệt ảnh chuẩn (3b), duyệt giọng (GĐ5) | Beat sheet, kịch bản, animatic, phê duyệt |
| Kỹ sư prompt & asset | DP + script supervisor | GĐ3 (3a, 3b), GĐ5, GĐ6; Cổng 3 | Vá prompt, restyle (GĐ7) | Ảnh mốc, PromptVersion, AudioTake, GenerationRun, LicenseRecord |
| Biên tập viên | Editor + colorist | GĐ7; Cổng 1; chuẩn bị GĐ9 | Chấm nhịp Cổng 2 | Bản dựng, phụ đề, DistributionVersion |

Hai điểm trong bảng cần giải thích. Một, vai "script supervisor" của kỹ sư tồn tại dưới dạng dữ liệu: trong phim người thật, người này đứng trên set ghi trang phục, đạo cụ, hướng nhìn của từng take [S15]; trong phim AI, "set" là bảng tính — kỹ sư ghi bảng continuity: cuối mỗi shot nhân vật mặc gì, cầm gì, nhìn về đâu, để shot sau khớp vào. Cách làm này không phải sáng chế: người làm loạt phim AI kết luận rằng nhất quán không phải tính năng mua được của mô hình mà là thói quen sản xuất — đặc tả nhân vật cố định, khung tham chiếu được khóa, bộ góc máy hẹp [S16]. Hai, việc kỹ sư ký Cổng 3 là thiết kế vận hành cho đội gọn: kỹ sư là người nắm LicenseRecord; mọi điểm nghi ngờ leo lên Đạo diễn quyết, và thiết kế sẽ hiệu chỉnh theo pilot.

Quy tắc bàn giao gồm năm điều:

1. Bàn giao bằng artifact, không bằng miệng. Mỗi giao việc trỏ tới một đầu ra có ID và trạng thái trong sổ cái. Studio hoạt hình làm việc này bằng production tracker: Kitsu của CGWire là một cơ sở dữ liệu sản xuất, nơi từng shot có trạng thái riêng và lịch sử bình luận đi kèm [S17]. Đội sản xuất nhỏ chưa cần phần mềm chuyên dụng; một bảng tính theo đúng 14 bảng ở 8.3 là đủ.
2. Hai vòng duyệt T1/T2. Người tạo tự kiểm trước, chủ trì giai đoạn duyệt sau — vòng lặp hai lớp đã chuẩn hóa trong sản xuất hoạt hình [S18]. Không ai nộp "thô" cho người sau tự sàng lọc.
3. Feedback mô tả vấn đề, không mô tả cách sửa. Người duyệt nói "shot 7 lệch hướng nhìn" chứ không "quay máy lại đi"; giữ đúng vai, tránh việc chủ trì biến thành người thực thi (quy ước nghiệm thu chi tiết ở Chương 15).
4. Không vượt cửa ải. Giai đoạn sau chỉ nhận đầu vào đạt tiêu chí của Bảng 8.1; không đạt thì trả về giai đoạn trước, không "vá chéo" trong lúc đang sinh.
5. Mở lock theo một quy tắc duy nhất, dùng chung với Chương 11. Tài sản hay prompt đã locked chỉ được mở lại bởi chủ sở hữu — kỹ sư prompt & asset — và phải có chấp thuận của đạo diễn AI; mỗi lần mở khóa ghi lý do vào audit trail — vệt không thể sửa, cho biết ai làm gì, khi nào, vì sao.

Một ví dụ cho thấy chuỗi chạy ra sao. Lấy cảnh paywall — mốc khóa thu phí — của một tập phim tâm lý gia đình mẫu: em bé khóc giữa đêm, nữ chính ôm bé dỗ dành, người đàn ông quyền lực đột nhập cửa phòng. Đạo diễn chốt beat và shot list bốn shot (GĐ2). Kỹ sư sinh *anchor* — ảnh gốc tham chiếu — cho em bé và nữ chính (GĐ3a), khóa nhất quán (GĐ3b), rồi khóa nhịp cận mặt hai giây rưỡi (GĐ4), ghi giọng dỗ dành (GĐ5), sinh shot trên ảnh mốc approved (GĐ6). Biên tập viên dựng và phát hiện shot 3 lệch hướng nhìn: bé nhìn sang phải trong khi nữ chính đứng bên trái. Lỗi được ghi Defect mức MAJOR, trả về GĐ6; kỹ sư sinh lại đúng shot 3 với prompt đã sửa hướng. Sổ cái cho biết shot này tiêu bốn lần sinh thay vì hai — con số chẳng ai nhớ nổi nếu không ghi. Cả chuỗi không cần một cuộc họp nào: mỗi người đọc trạng thái của hàng Shot là biết việc của mình.

## 8.3 Sổ cái dữ liệu: mười bốn bảng hôm nay, nền tảng ngày mai

Người làm phim dài hơi chia sẻ cùng một nguyên tắc: "quyết định tất cả trước khi sinh, lưu thành dữ liệu, và chỉ yêu cầu mô hình video làm cho nó trông thật" [S11]; dự án dài đẩy xa hơn — mỗi shot là một bản ghi dữ liệu trên timeline: ai xuất hiện, ở đâu, di chuyển ra sao, cảm xúc đầu–cuối, lời thoại, với nhân vật và bối cảnh tham chiếu theo ID, không mô tả hai lần [S11]. Studio hoạt hình đã ngành hóa việc này bằng production tracker: Kitsu liệt kê tài sản nào thuộc shot nào, cho duyệt qua playlist phiên bản để đối chiếu các bản giao, và báo cáo trạng thái cả dự án [S17]. Người làm phim AI một mình giữ đúng triết lý ấy trong bảng tính: các hướng dẫn gọi đây là *shot ledger* — một hàng một shot, ghi trạng thái, công cụ, prompt, ảnh tham chiếu, phiên bản tốt nhất [S14]; trường log sinh được chuẩn hóa thành số shot, prompt nguyên văn, model và phiên bản, seed, đường dẫn file, thời điểm, trạng thái duyệt [S19]. Nguyên tắc bao trùm: một prompt muộn phải truy vết được về shot, keyframe và bản ghi continuity mà nó phục vụ [S20].

Từ các thực hành đó, quy trình chốt sổ cái dữ liệu (*data ledger* — mượn nghĩa "sổ cái" kế toán: cuốn sổ ghi mọi thực thể và giao dịch của dự án) gồm 14 bảng: chín bảng khung nội dung và năm bảng khung đảm bảo–phát hành. Giai đoạn làm tay, Google Sheets hoặc một file Notion là đủ; điều bắt buộc là *schema* — lược đồ dữ liệu, tức bản đặc tả bảng nào tồn tại, cột gì, liên kết ra sao — không được đổi tùy tiện.

Bảng 8.3. Chín bảng khung nội dung

| Bảng | Lưu gì | Liên kết chính | Ai ghi — khi nào |
|---|---|---|---|
| Project | project_id; một hàng mỗi phim: tên, dải thời lượng tập, nhánh quyền tổng (A/B/C), người phụ trách | — | Đạo diễn, khi mở phim |
| Episode | episode_id; số tập, thời lượng mục tiêu, mốc paywall (dải phổ biến tập 8–12 — Chương 3), trạng thái | Thuộc Project | Đạo diễn, khi chốt tập |
| Scene | scene_id; địa điểm, thời gian, beat mà cảnh phục vụ | Thuộc Episode | Đạo diễn, khi khóa kịch bản |
| Shot | shot_id; cỡ cảnh, góc, chuyển động; nhân vật (character_refs[]); thoại tham chiếu AudioTake; animatic_ref; duration_locked (thời lượng chốt GĐ4); generation_runs[] (mọi run_id, kể cả take hỏng); status | Thuộc Scene, Character, AudioTake | Kỹ sư prompt & asset khởi tạo và cập nhật; Đạo diễn AI ký approved |
| Character | character_id; canonical_sheet_ref (ảnh anchor approved); prompt_version_ref; voice_preset; license_record_id; mô tả cố định 50–80 từ; biến thể trang phục | Thuộc Project | Kỹ sư, khi duyệt casting ảnh |
| PromptVersion | prompt_version_id; nội dung nguyên văn, người viết, lý do đổi | Append-only gắn Shot, Character | Kỹ sư, mỗi lần sửa prompt |
| GenerationRun | run_id; model và phiên bản, seed, tham số, file kết quả, chi phí tín dụng, đánh giá keep/maybe/reject | Gắn PromptVersion, ModelSnapshot | Kỹ sư, mỗi lần sinh |
| Review | review_id; người duyệt, đối tượng (bảng + ID), kết quả, nhận xét | Gắn Shot, Scene, Episode | Người duyệt tương ứng |
| Defect | defect_id; mô tả, mức BLOCKER/MAJOR/MINOR, vị trí (shot_id, timecode), người gánh, trạng thái | Gắn Shot | Ai phát hiện cũng ghi được |

Ô mốc paywall của bảng Episode ("dải phổ biến tập 8–12 — Chương 3") kéo theo hai chỉ số phải đo riêng, không gộp làm một: paywall reach — tỷ lệ người xem đi tới được tập paywall, tính trên toàn bộ người xem bắt đầu từ tập 1; và paywall conversion — tỷ lệ trong số đã chạm tường mà mua. Tách hai tỷ số là bắt buộc: reach nói phễu quảng cáo dẫn tới tường tốt, conversion nói tường bán được hàng, và cải thiện một bên không tự kéo bên kia — chẩn đoán lẫn lộn hai mẫu tính sẽ sửa sai chỗ. Số đo độc lập của dự án cho hai chỉ số này sẽ thu thập sau pilot ở Chương 16; ngưỡng ngành và cách đọc trình bày ở mục 17.1.

Bảng 8.4. Năm bảng khung đảm bảo và phát hành

| Bảng | Lưu gì | Liên kết chính | Ai ghi — khi nào |
|---|---|---|---|
| LicenseRecord | license_id; nguồn quyền của từng đầu vào: nhánh A/B/C, giấy phép nhạc, sự đồng thuận của giọng clone, điều khoản dịch vụ, evidence_ref | Gắn mọi bảng đầu vào | Kỹ sư ghi; Đạo diễn kiểm — đầu vào bắt buộc của Cổng 3 |
| Approval | approval_id; approver_role (vai người ký: đạo diễn, kỹ sư, biên tập); đối tượng duyệt (bảng + ID); thời điểm; kết quả; evidence_ref (ảnh chụp, chữ ký hoặc mã băm) | Gắn Review | Người duyệt, tại các cổng khóa |
| AudioTake | take_id; câu thoại, giọng dùng, file, ngày ghi, đánh giá chất lượng | Gắn Shot | Kỹ sư, khi ghi giọng |
| ModelSnapshot | snapshot_id; tên model và phiên bản, giá ghi nhận kèm ngày, quyền thương mại output | Gắn GenerationRun | Kỹ sư, khi đổi model và định kỳ hàng tuần |
| DistributionVersion | distribution_id; kênh, thông số kỹ thuật, phụ đề, nhãn AI, ngày xuất, link | Gắn Episode | Biên tập viên, tại GĐ9 |

Các trường nêu trên là mức tối thiểu để sổ cái chạy được thật: mỗi bảng một khóa riêng (project_id, shot_id, run_id, approval_id...). Trường canonical_sheet_ref của Character chỉ trỏ tới bản approved; animatic_ref và duration_locked giữ chữ ký của GĐ4; license_record_id gắn nhân vật với hồ sơ quyền để Cổng 3 ký trên bản ghi (Chương 7). Trường generation_runs[] của Shot ghi mọi run_id kể cả take hỏng — hàng đợi và sổ chi phí mà orchestrator ở Chương 19 đọc. Approval lưu approver_role theo vai nên đổi người không vỡ lược đồ; evidence_ref làm mọi chữ ký tìm lại được.

Bốn quy tắc vận hành làm sổ cái khác một bảng tính thường. PromptVersion chỉ phụ thêm (*append-only*): sửa prompt là thêm phiên bản mới, không ghi đè bản cũ, vì cặp prompt cũ + seed cũ là cách duy nhất tái lập một kết quả đã duyệt; nhớ rằng cố định *seed* giúp lặp lại kết quả khi giữ nguyên mọi thiết lập, nhưng seed không thay thế được tham chiếu ảnh — cùng seed với prompt khác vẫn cho nhân vật khác [S21]. GenerationRun vừa là biên bản kỹ thuật vừa là sổ kế toán tín dụng: chi phí mỗi shot dùng được chỉ tính nổi khi mọi lần sinh, kể cả take hỏng, đều nằm trong bảng. ModelSnapshot tồn tại vì giá và quyền thương mại của mô hình thay đổi liên tục: mọi con số chi phí ở Chương 18 chỉ kiểm chứng được nếu gắn với snapshot có ngày. LicenseRecord và Approval là cặp bằng chứng: Cổng 3 không ký trên cảm tính mà ký trên bản ghi; nếu một ngày bị khiếu nại hoặc takedown, đây là hàng rào đầu tiên (Chương 7).

Trạng thái của tài sản chạy theo ba mức.

Bảng 8.5. Ba trạng thái của tài sản trong sổ cái

| Trạng thái | Nghĩa | Ai được chuyển |
|---|---|---|
| draft | Đang làm, đổi tự do | Ai cũng ghi được |
| locked | Đã chốt làm mốc; mở lock chỉ bởi chủ sở hữu tài sản (kỹ sư prompt & asset) sau khi đạo diễn AI chấp thuận, ghi lý do vào audit trail — quy tắc thống nhất với Chương 11 | Chủ trì giai đoạn khóa |
| approved | Đã qua duyệt kèm bản ghi Approval; chỉ bản approved nạp vào giai đoạn sau (ví dụ ảnh mốc nạp vào sinh shot) | Người duyệt theo thẩm quyền: ảnh mốc do đạo diễn AI ký (Chương 11); đầu ra cổng do người ký cổng |

Defect chạy theo bốn trạng thái: open (mới ghi, chưa ai nhận), in-review (đang xử lý hoặc đang tranh luận), resolved (đã sửa và được người ghi xác nhận), wontfix (chủ động không sửa, bắt buộc ghi lý do). Ba mức nghiêm trọng đóng vào checklist 60 điểm của Chương 15 — 17 BLOCKER, 31 MAJOR và 12 MINOR, cộng đúng 60; ở đây chỉ cần thấy hệ quả: khi trạng thái nằm ngoài đầu người, "họp lỗi tuần" biến từ kể chuyện thành đọc báo cáo.

### Vì sao "tự động hoá chỉ khuếch đại trật tự hiện có"

Tự động hoá không tạo ra trật tự; nó nhân tốc độ, số lượng và tần suất của đúng quy trình bạn đang có — kể cả khi quy trình đó là hỗn loạn. Nếu hôm nay tên file đặt bừa, nền tảng tự động ngày mai sẽ sinh hàng trăm file bừa mỗi giờ; nếu prompt nằm rải rác trong chat, chương trình tự động sẽ gọi mô hình bằng prompt rải rác ấy, và không ai tái lập được kết quả. Ngược lại, khi mọi quyết định đã thành dữ liệu có ID và trạng thái, tự động hoá chỉ cần "đọc" sổ cái: hàng đợi shot chờ sinh là bảng Shot lọc theo status; *character vault* — kho nhân vật tái sử dụng — là bảng Character; bằng chứng duyệt là bảng Approval với evidence_ref trỏ tới được. Phần thưởng ít người ngờ tới: dữ liệu sạch cho phép chuyển một phần kiểm tra chất lượng thành logic — hệ thống so sánh thuộc tính nhân vật giữa các cảnh ngay trong cơ sở dữ liệu, bắt trang phục lệch trước khi tốn một đồng tín dụng vào sinh [S19].

Đó là lý do sổ cái không phải giấy tờ hành chính, mà là ba thứ một lúc. Với pháp lý, nó là bằng chứng: Cổng 3 chỉ ký được khi LicenseRecord đủ, và hồ sơ càng cần thiết khi nội dung chuyển thể (Chương 7). Với quản trị, nó là dữ liệu thô của Chương 18: tỷ lệ reshoot, defect rơi vào giai đoạn nào, tín dụng tiêu mỗi shot dùng được. Với nền tảng, nó là bản đặc tả đảo ngược: khi Chương 19 dựng *orchestrator* — chương trình điều phối gọi API mô hình theo hàng đợi — cùng character vault và audit trail, hệ thống không thiết kế lại từ đầu mà triển khai đúng 14 bảng này thành phần mềm. Cần nói thẳng: thiết kế 14 bảng là khuyến nghị thực hành, chưa phải thực tiễn đã công bố rộng rãi; nhưng từng mảnh đều trích được từ thực hành người đi trước, và phần mềm theo dõi sản xuất của studio hoạt hình chứng minh mô hình dữ liệu tương tự đã chạy ở quy mô công nghiệp [S17].

Chương 9 sẽ bước vào hai giai đoạn đầu tiên — phân tích tập gốc và dựng kịch bản mới — nơi trật tự vừa dựng lên gặp ngay bài kiểm tra khó nhất: biến một câu chuyện người khác kể thành câu chuyện của riêng bạn, hợp pháp.

### Tóm tắt chương

Quy trình chín giai đoạn — với GĐ3 chạy thành hai bước 3a sinh ảnh và 3b khóa nhất quán — được tổ chức theo nguyên lý "mỗi giai đoạn một loại quyết định", với đầu vào, đầu ra, chủ trì và tiêu chí hoàn thành tường minh, và các giai đoạn khóa nhau theo chiều dọc. Reshoot được thiết kế thành lớp ngân sách có trần take và điều kiện dừng theo cảnh chủ lực, không phải sự cố xử lý tùy hứng. Đội sản xuất ba vai kế thừa năm chức danh điện ảnh; điều bắt buộc là trách nhiệm tách bạch trên giấy và bàn giao bằng artifact có ID, trạng thái, theo hai vòng duyệt. Sổ cái gồm 14 bảng — chín bảng nội dung, năm bảng đảm bảo–phát hành — đủ trường tối thiểu để triển khai, trong đó trường tham chiếu chỉ trỏ bản approved. Ba trạng thái tài sản draft/locked/approved và quy tắc mở lock dùng chung với Chương 11; defect có bốn trạng thái; prompt chỉ phụ thêm. Sổ cái là hợp đồng dữ liệu giữa con người hôm nay và nền tảng ngày mai, vì tự động hoá chỉ khuếch đại trật tự hiện có chứ không sinh ra trật tự. Mười bốn bảng này sẽ theo bạn suốt các chương còn lại của phần quy trình.

### Nguồn chương

[S1] PlayPause — Animation Production Pipeline: Review Gates by Stage — https://playpause.io/blogs/animation-production-pipeline-review (ngày truy cập 29/11/2026)
[S2] Cinema Marketplace — The AI Filmmaking Workflow — https://cinemamarketplace.com/learn/ai-filmmaking-workflow (ngày truy cập 29/11/2026)
[S3] Arctic7 — Film Production Quality Assurance: Quality Gates — https://www.arctic7.com/post/film-production-quality-assurance (ngày truy cập 29/11/2026)
[S4] Reddit r/AiVideos_NoRules — How You Get Character Consistency Between Shots (anchor 3–4 góc, nền xám) — https://www.reddit.com/r/AiVideos_NoRules/comments/1v1i2ls/this_is_how_you_get_character_consistency_between/ (ngày truy cập 29/11/2026)
[S5] Toon Boom Learn — Pre-production (storyboard, animatic/leica) — http://learn.toonboom.com/modules/animation-workflow/topic/pre-production (ngày truy cập 29/11/2026)
[S6] Deadline — ReelShort Founder Joey Jia on Next Steps for Microdrama (tập 1–2 phút, 70–80 tập/mùa) — https://deadline.com/2026/06/microdrama-ai-reelshort-joey-jia-crazy-maple-studio-asia-1236958231 (ngày truy cập 29/11/2026)
[S7] Screenweaver — Short Drama Episode Structure: Hook, Turn, Cliffhanger — https://www.screenweaver.ai/blog/short-drama-episode-structure (ngày truy cập 29/11/2026)
[S8] Bottle Rocket Content — How to Lip Sync AI Video (khóa thoại trước khi tạo hình) — https://www.bottlerocketcontent.com/how-to-lip-sync-ai-video (ngày truy cập 29/11/2026)
[S9] Canadian Cinema Editors — The Editor's Taskbook (picture lock, dailies) — https://cceditors.ca/wp-content/uploads/CCE_Editors_Taskbook_EN_v1.0.pdf (ngày truy cập 29/11/2026)
[S10] Dramaloft — The Vertical Drama Format: A Simple Technical Reference (9:16, 1080×1920, vùng an toàn) — https://creators.dramaloft.com/blog/vertical-drama-format-technical-guide (ngày truy cập 29/11/2026)
[S11] Reddit r/aivideomaking — How I'm Handling Character and Scene Consistency (dự án 1.600+ shot) — https://www.reddit.com/r/aivideomaking/comments/1xo7upe/how_im_handling_character_scene_consistency/ (ngày truy cập 29/11/2026)
[S12] HumanAIGC — Wan2.2 Animate (restyle, thay nhân vật, giữ diễn xuất) — https://humanaigc.github.io/wan-animate (ngày truy cập 29/11/2026)
[S13] Orelon — Short Film Production With AI: Concept to Screen Workflow (4–6 take, trần 6–10) — https://orelon.ai/blog/ai-short-film-production-workflow (ngày truy cập 29/11/2026)
[S14] Domer AI — From Script to Shot List: AI Video Pre-Production Workflow (shot ledger, đặt tên, version) — https://domer.io/blog/ai-video-script-to-shot-list-preproduction-workflow (ngày truy cập 29/11/2026)
[S15] Wikipedia — Film Crew (script supervisor, editor, colorist) — https://en.wikipedia.org/wiki/Film_crew (ngày truy cập 29/11/2026)
[S16] DEV Community — Keeping the Same Character Across AI Video Shots: A Short-Drama Workflow — https://dev.to/xinyue_zhan_35ea4c0965196/keeping-the-same-character-across-ai-video-shots-a-short-drama-workflow-o97 (ngày truy cập 29/11/2026)
[S17] CGWire — Kitsu, Open-Source Production Tracker (cơ sở dữ liệu sản xuất, casting, phiên bản) — https://www.cg-wire.com/kitsu (ngày truy cập 29/11/2026)
[S18] CGWire Blog — Stages of an Animation Production (vòng lặp duyệt T1/T2) — https://blog.cg-wire.com/stages-of-an-animation-production-or-how-to-better-anticipate-problems (ngày truy cập 29/11/2026)
[S19] MindStudio — How to Build an AI Film Production Workflow (shot log database, trường log, kiểm tra continuity bằng dữ liệu) — https://www.mindstudio.ai/blog/ai-film-production-workflow-claude-code-mcp (ngày truy cập 29/11/2026)
[S20] Seedance Media — AI Video Production Workflow: 8 Stages (chuỗi artifact truy vết) — https://seedancemedia.com/learn/ai-video-production-workflow (ngày truy cập 29/11/2026)
[S21] Vidu Platform Docs — Reference to Video (tham số seed) — https://platform.vidu.cn/docs/reference-to-video (ngày truy cập 29/11/2026)
[S22] NetShort — User Agreement, NETSTORY PTE.LTD. (cập nhật 21/06/2024; §5.1, §6.2, §9.2, §11.2) — https://netshort.com/agreement/1 (ngày truy cập 29/11/2026)
[S23] Luật Trí tuệ nhân tạo 134/2025/QH15 (Điều 11, hiệu lực 01/3/2026) và Nghị định 142/2026/NĐ-CP (30/04/2026) — https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Luat-Tri-tue-nhan-tao-2025-so-134-2025-QH15-679013.aspx (ngày truy cập 29/11/2026)
[S24] Luật số 75/2025/QH15 sửa đổi Luật Quảng cáo (Điều 23 quảng cáo trên mạng, hiệu lực 01/01/2026) và Nghị định 342/2025/NĐ-CP (hiệu lực 15/02/2026) — https://thuvienphapluat.vn/chinh-sach-phap-luat-moi/vn/ho-tro-phap-luat/chinh-sach-moi/88658/quy-dinh-ve-quang-cao-tren-mang-tu-01-01-2026 ; https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-342-2025-nd-cp-468584.htm (ngày truy cập 29/11/2026)
