---
chapter: ch11
title: "GĐ3b: Khóa nhất quán nhân vật và bối cảnh"
source_chapters: [ch11]
anchors: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24]
review_after: 120d
---

# Chương 11. GĐ3b: Khóa nhất quán nhân vật và bối cảnh

Chương 10 đã giúp bạn dựng được bộ ảnh gốc cho từng nhân vật và bối cảnh; chương này giải bài toán khó hơn: giữ cho cùng một gương mặt, một bộ trang phục, một căn phòng trông giống nhau qua ba mươi đến năm mươi shot và nhiều tập liên tiếp. Trong pipeline chín giai đoạn của cuốn sách (Chương 8), GĐ3 gồm hai bước — 3a sinh ảnh và 3b khóa nhất quán; chương này là bước 3b, nằm giữa khâu sinh ảnh (Chương 10) và animatic (GĐ4). Sau chương này, bạn biết cách tách bạch năm loại nhất quán để chẩn đoán đúng chỗ hỏng, chọn một trong ba con đường khóa cho từng nhân vật, quản lý phiên bản tài sản theo kỷ luật của lập trình viên, bắt sai lệch giữa các shot trước khi vào dựng, và hiểu vì sao seed không thể thay thế ảnh tham chiếu.

## 11.1 Năm loại nhất quán: tách bạch trước khi khóa

Model sinh video như Kling, Vidu hay Seedance tạo ra từng clip độc lập: mỗi lần gọi, nó "tưởng tượng lại" nhân vật từ đầu, vì model không có trí nhớ về lần sinh trước [S1]. Gương mặt, tóc, trang phục và cả căn phòng vì thế có thể thay đổi giữa các shot — cộng đồng gọi là trôi nhân vật (*drift*). Với clip vui đăng mạng, drift chỉ là phiền phức thẩm mỹ; với phim dọc revenge hay alpha werewolf, nơi khán giả phải nhận ra đúng một gương mặt qua hàng chục cảnh, drift giết chết tính tin cậy của sản phẩm. Chống drift bắt đầu không phải từ công cụ mà từ phân loại: một shot hỏng có thể "đúng người, sai áo", "đúng áo, sai ánh sáng", hay "đúng cả hai nhưng cái cửa đã đổi chỗ"; không tách bạch được, phản ứng tự nhiên của đội là sinh lại toàn bộ — tốn tiền và lặp lại đúng lỗi cũ. Quy trình hệ thống hóa thành năm loại, tổng hợp từ kinh nghiệm người làm phim AI dài hơi [S1][S2][S3] và tài liệu chính thức của các nền tảng [S8][S9].

Loại thứ nhất là nhất quán nhận dạng (*identity consistency*): gương mặt và mọi thứ làm nên "đó là người đó" — cấu trúc xương, dáng tóc, màu mắt, các dấu đặc trưng như sẹo hay cặp ghim tóc. Đây là loại quan trọng nhất và dễ trôi nhất, vì không có mô tả văn bản nào khớp đúng một khuôn mặt. Kinh nghiệm người dùng Vidu chỉ ra vùng trôi đầu tiên cần soi: đường chân tóc, hàm và tai [S9]. Kiểm tra: đặt cận mặt của shot cạnh ảnh chuẩn cùng góc nhìn (bộ ảnh gốc ở Chương 10), soi ba vùng đó trước khi xem tổng thể.

Loại thứ hai là nhất quán trang phục (*costume consistency*): đúng bộ đồ, đường may, lớp áo trong — ngoài, phụ kiện đeo trên người; trang phục trôi ở mức chi tiết trước khi trôi ở mức tổng thể [S9]. Cần kỷ luật phân biệt trôi ngoài ý muốn với đổi đồ theo kịch bản: cô dâu trong một tập phim giả tưởng đổi từ váy cưới sang đồ thường là thay đổi chủ đích, phải ghi trong continuity bible như một trạng thái hợp lệ. Kiểm tra: đối chiếu với ảnh trang phục chuẩn và đếm phụ kiện.

Loại thứ ba là nhất quán dáng và tư thế (*pose consistency*): tỷ lệ cơ thể, chiều cao tương đối giữa các nhân vật, vóc dáng, số ngón tay — nơi cư trú của lỗi kinh điển "tay sai". Đây cũng là lý do ảnh chuẩn của Chương 10 dùng thân toàn phần nhưng không có đầu: tránh tạo ra "gương mặt thứ hai" ít chi tiết mà model lẫn vào khi sinh [S2]. Kiểm tra: so tỷ lệ đầu–thân với ảnh chuẩn, soi từng bàn tay một.

Loại thứ tư là nhất quán ánh sáng (*lighting consistency*): hướng sáng, nhiệt độ màu, bóng đổ phải do bối cảnh quyết định chứ không phải mỗi shot một kiểu. Gương mặt đúng nhưng bóng đổ lật ngược giữa hai shot trong cùng căn phòng là lỗi ánh sáng, và cách sửa khác hẳn cách sửa lỗi nhận dạng. Kiểm tra: đặt mọi shot của cùng cảnh cạnh nhau theo trình tự, so hướng bóng và màu da.

Loại thứ năm là nhất quán không gian (*spatial consistency*): bố cục bối cảnh — cửa, bàn, hướng di chuyển — và quy tắc 180 độ đã học ở Chương 2. Tài liệu Vidu cảnh báo cảnh góc rộng, chuyển động nhiều làm độ giống của cả nhân vật lẫn bối cảnh suy giảm, nên phải nạp tham chiếu bối cảnh kèm tham chiếu con người [S8]. Kiểm tra: đối chiếu với ảnh bối cảnh chuẩn (*location plate*), soi các vật lớn không đổi chỗ.

Bảng 11.1 gom lại để đối chiếu nhanh khi duyệt shot.

Bảng 11.1. Năm loại nhất quán và cách kiểm tra nhanh

| Loại nhất quán | Trôi thường thấy ở đâu | Cách kiểm tra nhanh |
|---|---|---|
| Nhận dạng | Đường chân tóc, hàm, tai | So cận mặt với ảnh chuẩn cùng góc; soi ba vùng rủi ro trước |
| Trang phục | Đường may, lớp áo, phụ kiện | So với ảnh trang phục chuẩn; đếm phụ kiện đeo trên người |
| Dáng và tư thế | Tỷ lệ cơ thể, bàn tay | So tỷ lệ đầu–thân với sheet; soi từng bàn tay |
| Ánh sáng | Hướng bóng, màu da | Đặt các shot cùng phòng cạnh nhau; so hướng bóng |
| Không gian | Vật lớn đổi chỗ | So với location plate; kiểm tra quy tắc 180 độ |

Nguồn: Vidu [S8][S9].

## 11.2 Ba con đường khóa: tham chiếu ảnh, LoRA, mô tả chuẩn hóa kèm seed

Vì model không nhớ gì giữa hai lần gọi, mọi kỹ thuật nhất quán cùng một nguyên lý: bớt phần model phải tự tưởng tượng bằng cách cho nó cùng một thông tin mỗi lần, ở càng nhiều "cửa" càng tốt [S1]. Trong thực tế 2026 có ba con đường chính, sắp theo mức ràng buộc tăng dần, và hai lớp bổ trợ.

Con đường thứ nhất là tham chiếu ảnh đa ảnh (*multi-image reference*): nạp ảnh nhân vật trực tiếp vào mỗi lần sinh video, không huấn luyện gì thêm — con đường duy nhất khả dụng trên các dịch vụ quản lý như Kling và Vidu, do đó phù hợp nhất với đội sản xuất gọn. Kling gọi cơ chế là Elements: từ phiên bản 1.6, nạp một đến bốn ảnh chủ thể — người, vật, cảnh — và có thể đặt cả bối cảnh, trang phục thành phần tử riêng [S4]; thư viện Element của Kling 3.0 nâng element thành tài sản hai đến bốn ảnh tái sử dụng xuyên dự án [S5]; Kling 4.0 — ra mắt chính thức toàn cầu ngày 15/10/2026 — mở rộng tới 15 tài sản và hỗ trợ tham chiếu đa nhân vật trong một cảnh [S6]. Vidu gọi là Reference to Video: ảnh tham chiếu đánh dấu ký hiệu @Tên trong prompt, tới bảy tham chiếu cùng lúc; tài liệu chính thức khuyến nghị ba đến năm ảnh, cùng phong cách, không mâu thuẫn thông tin trong prompt [S7][S8]. Với ảnh tĩnh, Midjourney V7 trở đi dùng Omni Reference (--oref): một ảnh mỗi prompt, trọng số mặc định 100 và nên giữ khiêm tốn, vì đẩy cao làm ảnh suy giảm chất lượng [S14].

Con đường thứ hai là LoRA — lớp trọng số nhỏ huấn luyện thêm bám vào model gốc, vốn đã giới thiệu ở Chương 6: "dạy" model một diễn viên riêng, gọi từ khóa kích hoạt là model sinh ra đúng người đó. Nhiều người làm loạt dài coi đây là chìa khóa nhận dạng vững trước thay đổi ánh sáng, góc máy, biểu cảm [S11], nhưng kết quả không bảo đảm: chất lượng phụ thuộc mạnh vào model nền và dữ liệu huấn luyện — cùng một công thức trên model khác hay trên bộ ảnh khác cho kết quả khác. Con số thực chiến dưới đây từ hướng dẫn cộng đồng cho Wan 2.2, model video mã nguồn mở của Alibaba — đến tháng 11/2026 dòng Wan đã lên 3.0, nên coi đây là điểm khởi đầu để thử lại trên bản mới: chỉ cần ảnh, không cần video — tối ưu mười lăm đến ba mươi ảnh với dáng, góc, biểu cảm đa dạng; huấn luyện vào phần low-noise expert vì nhận dạng nằm ở đó; learning rate 5e-5, khoảng 1.200–2.000 bước; trọng số khi sinh 0,6–0,8, đẩy lên 0,8–0,9 cho clip dài hơn năm giây [S12]. Giới hạn cần nói thẳng: Kling, Vidu hay Runway không mở fine-tune cho người dùng cá nhân trong tài liệu công khai được kiểm tra tại thời điểm tháng 11/2026, nên lộ trình này chỉ thực tế khi nhóm tự chạy model mở trên GPU thuê — RTX 4090 khoảng 0,34–0,89 USD mỗi giờ (RunPod), A100 80 GB khoảng 0,66–2,19 USD mỗi giờ, trong đó mức thấp nhất là chào bán trên marketplace Vast.ai và biến động theo host, mức cao là giá Secure của RunPod đọc ngày 26/11/2026 — tất cả tại thời điểm tháng 11/2026 [S18][S19]; một lượt huấn luyện mất vài giờ, tức vài USD đến vài chục USD mỗi nhân vật [ước tính].

Con đường thứ ba là mô tả chuẩn hóa kèm seed: không nạp ảnh, không huấn luyện — một đoạn mô tả 50–80 từ lặp nguyên văn trong mọi prompt, kèm tham số seed cố định (giải thích ở 11.5). Đây là con đường rẻ nhất và là nền móng của mọi con đường: kinh nghiệm được chia sẻ trên cộng đồng Reddit (11/2026, chưa kiểm chứng độc lập) từ người làm lại phim Metropolis hơn 1.600 shot là định nghĩa nhân vật một lần dưới dạng dữ liệu, mọi shot hút từ nguồn đó, tham chiếu theo ID, không mô tả hai lần [S1]. Nhưng đứng một mình, nó bền về quy trình lại yếu về kết quả: giữ nguyên seed mà đổi prompt thì gương mặt đã khác [S20] — mục 11.5 sẽ đo con số cụ thể.

Hai lớp bổ trợ hoàn thiện bức tranh. Khung đầu/khung cuối (*first/last frame*) và nối chuỗi (*chaining*) — dùng khung cuối clip này làm khung đầu clip kế — là ràng buộc cứng nhất mà các nhà cung cấp công bố, nhưng "ghim hai khung cùng một người không bảo đảm gương mặt ở giữa vẫn đúng" [S13][S24]. Thay mặt hoặc nhuộm lại (*face-swap* / *restyle*) ở hậu kỳ — như Wan2.2 Animate hay FaceFusion — là lớp vá sau khi sinh, xử lý ở 11.4 [S11][S16].

Chọn con đường theo bốn câu hỏi. Một: nhóm dùng dịch vụ quản lý hay tự host model mở? Dịch vụ quản lý — tham chiếu ảnh là chọn mặc định, vì LoRA không khả dụng. Hai: nhân vật sống qua bao nhiêu tập? Một tập, ít cảnh — mô tả chuẩn hóa kèm tham chiếu ảnh đủ dùng. Ba: nhân vật chủ lực nhiều tập, chịu ánh sáng và góc máy phức tạp, nhóm lại có người biết huấn luyện kèm GPU? — cân nhắc LoRA. Bốn: ngân sách bằng không? Bible kèm seed trước, tham chiếu ảnh sau. Với dự án sản xuất loạt phim chuyển thể, khuyến nghị đặt ra là: xây mọi nhân vật thành element/tham chiếu tái sử dụng ngay từ tập 1, mỗi nhân vật một bộ ảnh chuẩn theo Chương 10, khi element hóa chọn hai đến bốn ảnh đại diện; LoRA chỉ giữ làm vũ khí dự trữ cho nhân vật xuyên phim, nếu tham chiếu ảnh bắt đầu trôi và đội sẵn sàng kỹ năng tự host [khuyến nghị thực hành].

Bảng 11.2 tổng hợp chi phí và độ bền, ngày kiểm chứng 29/11/2026.

Bảng 11.2. So sánh chi phí và độ bền của các con đường khóa nhất quán

| Con đường | Công cụ tiêu biểu | Chi phí | Độ bền nhận dạng | Phù hợp nhất khi |
|---|---|---|---|---|
| Tham chiếu ảnh đa ảnh | Kling Elements (1–4 ảnh; 3.0: 2–4 ảnh; 4.0: tới 15 tài sản), Vidu Reference to Video (tới 7) | Không phí huấn luyện; tính vào credit sinh video | Trung bình: vững ở cận/trung cảnh; giảm ở góc rộng | Đội nhỏ dùng dịch vụ quản lý; tái sử dụng xuyên tập |
| LoRA nhân vật | Wan 2.2 character LoRA (video), Flux LoRA (keyframe) | GPU thuê 0,34–2,19 USD/giờ (tháng 11/2026); huấn luyện vài giờ | Thường vững nhất khi huấn luyện tốt; kết quả thay đổi theo model nền và dữ liệu huấn luyện | Loạt dài, nhân vật chủ lực, nhóm tự host model mở |
| Mô tả chuẩn hóa + seed | Tự viết trong bible; tham số seed trên API (Vidu) | 0 USD | Yếu nhất: chỉ giữ bố cục khi thay đổi rất nhỏ | Nền cho mọi con đường; tái lập shot đã duyệt |
| [Bổ trợ] Khung đầu/khung cuối | Kling, Seedance, LTX, Mage | Tính vào credit sinh clip | Khóa hai đầu mút, không bảo đảm đoạn giữa | Nối clip liền mạch |
| [Bổ trợ] Restyle / face-swap | Wan2.2 Animate, Runway Aleph, FaceFusion, PuLID | Rẻ hơn sinh lại; FaceFusion miễn phí tự host | Vá cục bộ, không phải phương pháp chính | Shot diễn xuất đúng nhưng trôi nhẹ |

Nguồn: Kling [S4][S5][S6]; Vidu [S7][S8][S10]; Wan 2.2 [S12]; first/last frame [S13][S24]; giá GPU [S18][S19]; face-swap [S11][S16].

## 11.3 Quy trình khóa phiên bản: quản lý nhân vật như quản lý code

Nguyên lý từ người làm phim hơn 1.600 shot trên cộng đồng — đã trích ở Chương 8 và Chương 10 — quyết định thiết kế của mục này: chỉnh trên ảnh rẻ, không chỉnh trên video đắt [S1]. Quy trình khóa phiên bản biến nguyên lý đó thành bốn thành phần và một cơ chế bảo vệ.

Thành phần thứ nhất là ID nhân vật: một mã duy nhất, ví dụ CHAR-BK01 cho Vua Thú trong một phim giả tưởng, CHAR-BB01 cho em bé trong một phim tâm lý gia đình. Từ đó mọi tài liệu — shot list, prompt, log, báo cáo lỗi — nhắc nhân vật bằng ID, không mô tả lại: mỗi lần mô tả bằng từ khác là cho model một người khác, quy tắc trích trực tiếp từ kinh nghiệm phim độ dài feature [S1].

Thành phần thứ hai là bộ ảnh chuẩn (*anchor set*): sheet ba đến bốn góc sạch kèm một cận mặt, sinh trong một ảnh duy nhất, nền xám trung tính, ít chữ [S3]. Bộ ảnh không phải đống file rời mà là tài sản có trạng thái trong sổ cái: ba mức draft/locked/approved đã định nghĩa một lần ở Bảng 8.5 (Chương 8); còn quy tắc ảnh nào được phép dùng làm tham chiếu sinh shot thì cổng duyệt ảnh mốc ở Chương 10 đã chốt — chỉ ảnh đã qua cổng, kèm bản ghi Approval do đạo diễn AI ký, mới được nạp.

Thành phần thứ ba là prompt chuẩn: đoạn mô tả 50–80 từ lặp nguyên văn trong mọi prompt shot [S1]. Bản ghi phiên bản prompt chỉ phụ thêm, không sửa bản cũ — đúng quy ước append-only chung của sổ cái (Chương 8): muốn thử cách diễn đạt mới thì tạo bản ghi mới, vì các shot hôm qua được sinh bằng bản cũ — xóa bản cũ là mất điều kiện tái lập kết quả của chính mình.

Thành phần thứ tư là bộ ba model, seed, ngày. Mỗi lần sinh shot ghi một dòng vào sổ *GenerationRun* (Chương 8): ID nhân vật, phiên bản prompt, ảnh đầu vào, model và phiên bản, seed, tham số phụ, kết quả duyệt hay loại, người duyệt; kèm đó là bản ghi *ModelSnapshot* — model, phiên bản, giá, quyền thương mại output tại thời điểm dùng. Bộ ba này lộ giá trị khi có chuyện: Kling nhảy từ 3.0 lên 4.0, chất lượng gương mặt trong log đổi hẳn — không có ModelSnapshot, cả đội chỉ còn đoán "trước đây mình dùng phiên bản nào".

Bốn thành phần kết thành một "phiên bản nhân vật" đánh số như quản lý code (*versioning*): BK01@v1.0 là bộ gốc; BK01@v1.1 là chỉnh nhỏ không đụng nhận dạng — vết sáng hắt trên áo; BK01@v2.0 là thay đổi nhận dạng chủ đích — đổi kiểu tóc theo kịch bản. Quy ước vận hành: tăng số nhỏ cho chỉnh trang phục, đạo cụ, trạng thái; tăng số lớn cho chỉnh gương mặt, tóc, vóc dáng; mỗi lần đổi ghi lý do và người duyệt, giống một *commit* trong Git. Shot đã sinh bằng v1.0 không tự động làm lại — chỉ shot mới dùng bản mới; lỗi đã loang thì lập danh sách sinh lại (*re-shot list*). Cách đánh số là quy ước do quy trình đặt, cộng đồng chưa có chuẩn chung, nhưng nguyên lý "chỉ phụ thêm, không sửa bản cũ" được nhiều người dùng dài lâu đồng thuận [S1].

Quanh bốn thành phần là cơ chế khóa và kiểm toán, vận hành theo đúng quy tắc chung mà Chương 8 đã trình bày một lần: tài sản hay prompt đã locked chỉ được mở lại bởi chủ sở hữu của nó — trong đội sản xuất là kỹ sư prompt & asset — sau khi đạo diễn AI chấp thuận, và mỗi lần mở khóa ghi lý do vào vệt kiểm toán. Nếu thay đổi đụng tới nhận dạng, ảnh kết quả quay lại cổng duyệt của Chương 10 trước khi được dùng. Cơ chế này nghe hình thức, nhưng khi khán giả bắt gương mặt chính đổi người giữa tập 4 và tập 5, vệt kiểm toán cho phép lần ngược tìm đúng thay đổi đã sinh ra lỗi.

Một bài học đáng sao chép từ nhà làm phim 12 phút: coi nhân vật là "một hệ thống" — trạng thái trung lập, trang phục, và các biến trạng thái bật/tắt [S2]. Áp vào một cảnh phim kịch tính đô thị, nhân vật tỷ phú bị tra tấn có v1.0 (sạch) và biến trạng thái "thương tích, rách áo" bật/tắt theo cảnh; gương mặt vẫn khóa ở v1.0, chỉ trang phục và hiện trạng cơ thể thay đổi có kiểm soát.

Chia việc trong đội sản xuất: kỹ sư prompt & asset giữ kho tài sản và ghi log; đạo diễn AI duyệt khóa và ký duyệt ảnh chuẩn; biên tập viên có quyền đọc để khi dựng biết từng shot sinh từ phiên bản nào.

## 11.4 Bắt sai lệch giữa các shot và xử lý cảnh nhiều nhân vật

Khóa phiên bản là phòng ngừa; mục này là phát hiện. Cách rà hiệu quả nhất với đội nhỏ là bảng ảnh liên tiếp (*contact sheet* — thuật ngữ đã gặp ở Chương 8 khi chọn take; ở đây dùng theo nghĩa rộng hơn: ghép khung đại diện của mọi shot thành một bảng lớn theo trình tự cảnh): mắt người bắt khác biệt tốt hơn nhiều khi so hàng loạt so với soi lẻ. Lỗi bắt được ở giai đoạn ảnh chỉ tốn tiền ảnh; phát hiện sau khi dựng xong thì tốn cả tiền video lẫn thời gian dựng.

Checklist so sánh khung hình dưới đây đi theo đúng năm loại ở 11.1; mỗi shot được rà theo cặp — với shot trước nó (tính tiếp diễn) và với bộ ảnh chuẩn (tính chuẩn gốc). Mười câu, gắn vào bộ checklist in được ở Chương 21:

1. Gương mặt: ba vùng rủi ro — đường chân tóc, hàm, tai — có khớp ảnh chuẩn không [S9]?
2. Mắt: màu và kích thước có đổi giữa các shot không?
3. Tóc: màu, độ dài, kiểu có giữ nguyên trong cùng trạng thái không?
4. Trang phục: đường may, lớp áo, màu có trôi ở mức chi tiết không [S9]?
5. Phụ kiện đeo trên người còn đúng vị trí, đúng tay đeo không?
6. Tỷ lệ cơ thể và chiều cao tương đối giữa các nhân vật đứng cạnh có ổn định không?
7. Hướng sáng và nhiệt độ màu da có nhất quán trong cùng bối cảnh không?
8. Các vật lớn của bối cảnh có đổi chỗ so với location plate không?
9. Đạo cụ trong tay có khớp trạng thái mà kịch bản yêu cầu không?
10. Tông màu tổng thể có nhảy đột ngột giữa hai shot liền kề không?

Khi phát hiện sai lệch, phân loại mức độ trước khi tiêu tiền — theo đúng ba mức Defect của sổ cái (Chương 8). Trôi nhẹ trang phục, bóng đổ, tông màu: MINOR, vá hậu kỳ hoặc chấp nhận nếu ngoài cận mặt. Trôi nhận dạng ở shot phụ, không thoại: MAJOR, đổi cú quay hoặc vá cục bộ. Trôi nhận dạng ở cận mặt có thoại: BLOCKER — shot khán giả soi mặt lâu nhất, bắt buộc xử lý. Ba con đường vá, đắt dần theo thứ tự: thay mặt cục bộ bằng FaceFusion hay PuLID với ảnh chuẩn làm tham chiếu [S11][S16]; thay nhân vật hoặc nhuộm lại bằng Wan2.2 Animate — vừa animate theo diễn xuất vừa thay nhân vật trong video có sẵn, kèm cân bằng ánh sáng [S15]; sinh lại shot với bộ ảnh chuẩn — đắt nhất, sạch nhất. Kinh nghiệm cộng đồng thống nhất: face-swap là bước sửa cục bộ, không phải phương pháp chính [S17]. Nhóm tự host có thể tự động hóa: chấm tương đồng gương mặt bằng ArcFace từng khung, khung dưới ngưỡng tự động đánh dấu vá [S11]. Về ngưỡng: 0,85 là mức khắt khe theo kinh nghiệm cộng đồng khi kiểm tra nhất quán nhân vật AI, không phải chuẩn của ArcFace hay của ngành — tài liệu chính thức của InsightFace khuyến nghị dải cosine 0,30–0,45 ở FMR (*false match rate* — tỷ lệ khớp sai) 1e-4–1e-5, và ngưỡng phù hợp phải tính lại trên dữ liệu của bạn; coi 0,85 là điểm khởi đầu để hiệu chỉnh, chưa phải con số cố định.

Cảnh nhiều nhân vật trong cùng khung là vùng rủi ro cộng hưởng — cả năm loại dễ hỏng cùng lúc. Về khả năng công bố: Vidu nhận tới bảy tham chiếu cho nhiều nhân vật, nhiều bối cảnh [S7]; Kling 4.0 hỗ trợ đa nhân vật, đa góc nhìn với tối đa 15 tài sản [S6]. Nhưng khả năng cao không đồng nghĩa kết quả tốt: kinh nghiệm Vidu là bộ tham chiếu nên gọn — ba đến năm ảnh, cùng phong cách — và mỗi nhân vật nên thử ở ít nhất ba bối cảnh trước khi chốt [S8][S9].

Ba quy tắc cho cảnh đông người. Một: giảm ảnh mỗi nhân vật — một ảnh mặt, một ảnh thân thường ổn hơn sheet đầy đủ, vì ảnh nguồn nhiều làm model hạ độ phân giải và trộn đặc điểm giữa các người [theo kinh nghiệm cộng đồng, chưa được xác nhận]. Hai: gọi nhân vật trong prompt bằng tên kèm một đặc điểm phân biệt mạnh — "Vua Thú với sẹo dọc má trái", "cầu thủ số 9 đội đen" — để model có chỗ bám ngoài ảnh. Ba: khi hai nhân vật chính tương tác, viết cảnh kiểu truyền hình Mỹ — mỗi cú quay gần một người nói, cắt qua lại — vừa né giới hạn khớp khẩu hình đa nhân vật của Chương 12, vừa đúng ngôn ngữ thị giác của định dạng dọc [S2][S17]. Trong một cảnh nhóm với sáu cầu thủ hockey cùng hiện diện: cú toàn cảnh nhóm giữ hai đến ba giây nhìn xa — drift khó thấy; cú gần tách theo nhân vật; mỗi người gắn dấu phân biệt mạnh như màu áo, số áo [khuyến nghị thực hành]. Ở một tình huống khác: khuôn mặt em bé ít đặc trưng nên nhận dạng khó khóa nhất — gắn "nhận dạng phụ" vào trang phục và đạo cụ luôn theo bé, hạn chế cận mặt kéo dài.

## 11.5 Seed là gì và vì sao không phải giải pháp ổn định độc lập

Trong mọi cuộc thảo luận về nhất quán luôn có câu hỏi: "Cùng một seed thì nhân vật sẽ giống nhau, đúng không?" Câu trả lời là không — và hiểu vì sao không giúp bạn dùng seed đúng chỗ của nó.

Model khuếch tán — *diffusion*, thuật toán nền đã trình bày ở Chương 6 — bắt đầu từ dữ liệu nhiễu ngẫu nhiên có cấu trúc rồi khử nhiễu từng bước cho tới khi ra hình. Nhiễu ban đầu không ngẫu nhiên thật: nó sinh bởi một bộ sinh số giả ngẫu nhiên (*pseudorandom number generator*), và seed là con số khởi tạo bộ sinh đó. Cùng seed cho cùng chuỗi số, tức cùng nhiễu ban đầu — do đó, với điều kiện mọi thứ khác giống hệt, bạn nhận lại cùng kết quả [S20][S21]. Theo cách hình dung ở Chương 6: model là lò xo và xúc xắc; seed quyết định xúc xắc rơi thế nào ở lần tung đầu, prompt quyết định hướng lò xo cuộn.

Công dụng thật của seed nằm ở hai việc: tái lập — shot đã duyệt lưu kèm seed, cần sinh lại (nâng độ phân giải, vá chi tiết) thì dùng lại nguyên bộ seed, prompt, ảnh đầu vào, model; và cô lập biến số — giữ nguyên seed rồi đổi một chữ trong prompt là biết chính xác chữ đó gây ra gì, kỹ thuật gỡ lỗi kinh điển [S21].

Vậy vì sao seed không phải giải pháp nhất quán độc lập? Bốn lý do, đều là sự thật kỹ thuật chứ không phải hạn chế tạm thời. Thứ nhất, seed chỉ tái lập khi mọi đầu vào giống nhau: đổi một từ trong prompt, đổi độ phân giải, số bước hay bộ trọng số — kết quả đi hướng khác dù seed nguyên vẹn; độ phân giải và số bước là hai nguyên nhân phổ biến nhất [S20]. Thứ hai, quyết định nhất: cùng seed với prompt khác vẫn cho nhân vật khác. Thực nghiệm công bố tháng 11/2026 đo trực tiếp: giữ nguyên seed, đổi ngữ cảnh nhỏ ("cười") — gương mặt giữ gần nguyên, độ khớp thẻ khuôn mặt 0,73; đổi ngữ cảnh lớn ("quán cà phê") — "gần như người khác", độ khớp còn 0,33–0,38 [S22]. Seed chỉ bám được khác biệt nhỏ ở mức "biến thể của cùng một shot", không bám được "cùng nhân vật ở cảnh khác". Thứ ba, tính lặp lại không tuyệt đối ngay trong cùng hệ thống: máy, thư viện, phần cứng khác nhau có thể làm cùng seed cho kết quả lệch; đổi phiên bản model thì chắc chắn lệch [S20][S23]. Thứ tư, với dịch vụ video thương mại, seed là tham số công bố ở một số API (Vidu [S10]) nhưng thường không có cam kết tái lập tuyệt đối giữa các lần gọi, và mỗi lần model nâng cấp — Kling 1.6 lên 3.0 rồi 4.0 — seed cũ mất ý nghĩa [ước tính].

Kết luận thực dụng gọn trong một câu: dùng seed để tái lập một shot đã duyệt, dùng tham chiếu ảnh để giữ nhân vật giữa các shot khác nhau [S20]. Tách bạch hai vai trò tránh được cả hai lỗi ngược chiều: tin seed giữ nhân vật — shot mới ra người mới — và bỏ hẳn seed trong khi nó là công cụ gỡ lỗi rẻ nhất. Trong quy trình 11.3, seed là trường bắt buộc trong GenerationRun của từng shot, cạnh model và ngày — nhưng nó là hồ sơ của shot, không phải của nhân vật; nhân vật nằm trong bộ ảnh chuẩn và prompt chuẩn, nơi ID của nó đăng ký.

### Tóm tắt chương

Model sinh video không có trí nhớ, nên nhất quán phải được xây và được giữ chứ không tự đến. Năm loại nhất quán — nhận dạng, trang phục, dáng và tư thế, ánh sáng, không gian — cần tách bạch vì mỗi loại trôi ở chỗ khác nhau và được kiểm tra theo cách khác nhau. Ba con đường khóa chọn theo model đang dùng, tuổi thọ nhân vật và khả năng tự host: tham chiếu ảnh là xương sống cho đội sản xuất gọn dùng dịch vụ quản lý, LoRA là vũ khí dự trữ cho nhân vật chủ lực, mô tả chuẩn hóa kèm seed là nền của mọi con đường. Bộ ảnh chuẩn, prompt chuẩn, ID nhân vật và bộ ba model–seed–ngày kết thành phiên bản nhân vật, đổi theo quy tắc chỉ phụ thêm kèm vệt kiểm toán (Chương 8). Sai lệch được bắt bằng bảng ảnh liên tiếp và checklist mười câu, phân loại mức độ trước khi tiêu tiền; cảnh đông người cần tham chiếu gọn và cách viết một người một cú quay. Seed là chìa khóa tái lập một shot chứ không phải giữ một nhân vật — nhiệm vụ giữ nhân vật thuộc về ảnh tham chiếu; ảnh mốc đã khóa là điều kiện bước sang animatic và giọng nói ở chương sau.

### Nguồn chương

[S1] Reddit r/aivideomaking — How I'm handling character/scene consistency (dự án làm lại Metropolis hơn 1.600 shot) — https://www.reddit.com/r/aivideomaking/comments/1xo7upe/how_im_handling_character_scene_consistency/ (truy cập 29/11/2026)

[S2] Reddit r/aifilmmaking — What I learned about character consistency while making a 12-minute film — https://www.reddit.com/r/aifilmmaking/comments/1w484j8/what_i_learned_about_character_consistency_while/ (truy cập 29/11/2026)

[S3] Reddit r/AiVideos_NoRules — This is how you get character consistency between shots (bộ anchor 3–4 góc) — https://www.reddit.com/r/AiVideos_NoRules/comments/1v1i2ls/this_is_how_you_get_character_consistency_between/ (truy cập 29/11/2026)

[S4] Kling — AI Video Character Consistency (Elements, từ Kling 1.6) — https://kling.ai/quickstart/ai-video-character-consistency (truy cập 29/11/2026)

[S5] Kling — KlingAI Element Library 3.0 User Guide — https://kling.ai/quickstart/klingai-element-library-3-user-guide (truy cập 29/11/2026)

[S6] Kling — Release Notes: Kling 4.0 — https://kling.ai/release-note/release-notes/Kling_4 (truy cập 29/11/2026)

[S7] Vidu — Reference to Video — https://www.vidu.com/ai-reference-to-video (truy cập 29/11/2026)

[S8] Vidu blog — Consistent Character AI (khuyến nghị 3–5 ảnh tham chiếu) — https://www.vidu.com/blog/consistent-character-ai (truy cập 29/11/2026)

[S9] Vidu blog — Character Creator AI Video (vùng trôi gương mặt, thử 3 bối cảnh) — https://www.vidu.com/blog/character-creator-ai-video (truy cập 29/11/2026)

[S10] Vidu Platform (CN) — Reference to Video API (tham số seed) — https://platform.vidu.cn/docs/reference-to-video (truy cập 29/11/2026)

[S11] KaiPee — AI Video Actor Consistency: Technical Playbook, Part 1 (4 tầng khóa, ArcFace 0,85) — https://www.kaipee.co.uk/var/log/ai-video-actor-consistency-technical-playbook-part-1/ (truy cập 29/11/2026)

[S12] GitHub — DavidJBarnes/wan22-character-lora, GUIDELINES.md (Wan 2.2 LoRA: 15–30 ảnh, LR 5e-5, 1.200–2.000 bước) — https://github.com/DavidJBarnes/wan22-character-lora/blob/main/GUIDELINES.md (truy cập 29/11/2026)

[S13] Mage.space docs — First and Last Frames (chaining; giới hạn frame control) — https://docs.mage.space/features/first-and-last-frames (truy cập 29/11/2026)

[S14] Midjourney Docs — Omni Reference (--oref) — https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference (truy cập 29/11/2026)

[S15] Wan Animate (dự án nghiên cứu Alibaba) — Wan2.2 Animate (thay nhân vật, Relighting LoRA, chuỗi 77 khung) — https://humanaigc.github.io/wan-animate (truy cập 29/11/2026)

[S16] AiOFM — PuLID vs InstantID vs FaceID (điều kiện hóa diffusion vs face-swap thực thụ) — https://aiofm.info/en/guides/pulid-vs-instantid-vs-faceid (truy cập 29/11/2026)

[S17] iimagined.ai — Consistent Character AI: Complete Guide (face-swap là bước sửa cục bộ) — https://iimagined.ai/blog/consistent-character-ai-complete-guide/ (truy cập 29/11/2026)

[S18] ImageLoRA — Cheapest GPU to train a LoRA (live prices, dữ liệu 20/10/2026) — https://imagelora.dev/guides/cheapest-gpu-for-lora-training (truy cập 29/11/2026)

[S19] RunPod — GPU Cloud Pricing (cập nhật 26/11/2026) — https://www.runpod.io/pricing (truy cập 29/11/2026)

[S20] Multigrid — Seeds, Determinism, and Reproducing an Image (04/08/2026) — https://multigrid.ai/learn/image-generation-seeds (truy cập 29/11/2026)

[S21] Chris McCormick — Steps and Seeds in Stable Diffusion (11/01/2023) — https://mccormickml.com/2023/01/11/steps-and-seeds/ (truy cập 29/11/2026)

[S22] Debimate — Character Consistency: những gì khớp và những gì vỡ khi vẽ lại cùng nhân vật (11/11/2026, thực nghiệm đo độ khớp khuôn mặt) — https://debimate.jp/notes/generative-ai/character-consistency (truy cập 29/11/2026)

[S23] Stable Diffusion Online Model Lab — Why the same seed does not make different checkpoints directly comparable (24/08/2026) — https://stablediffusion.online/blog/why-same-seed-different-checkpoints-not-comparable (truy cập 29/11/2026)

[S24] Prompt Architects — First Frame and Last Frame Control — https://prompt-architects.com/blog/371-first-frame-and-last-frame-control/ (truy cập 29/11/2026)
