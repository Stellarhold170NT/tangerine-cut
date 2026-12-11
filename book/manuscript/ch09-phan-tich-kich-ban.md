---
chapter: ch09
title: "Phân tích tập gốc và dựng kịch bản mới (GĐ1–2)"
source_chapters: [ch09]
anchors: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25]
review_after: 120d
---

# Chương 9. Phân tích tập gốc và dựng kịch bản mới (GĐ1–2)

Trong dây chuyền chín giai đoạn đã vẽ ở Chương 8, hai giai đoạn đầu — phân tích tập gốc và dựng kịch bản mới — quyết định cả dự án: mọi đồng tiền đổ vào sinh ảnh, giọng nói và sinh shot sau này đều ăn đầu vào của hai bước này, và mọi rủi ro pháp lý cũng nảy mầm từ đây. Chương này cung cấp ba công cụ dùng được ngay: khung "ba nhánh hợp pháp" để chọn nguồn trước khi bấm phát bản gốc tham chiếu; prompt phân tích cho Gemini kèm bốn kỹ thuật chống bịa; prompt dựng kịch bản cho ChatGPT với bộ quy tắc né "bẫy cảnh", kèm ngoại lệ có kiểm soát cho những cảnh thể loại buộc phải có; và shot list chuẩn cột với một ví dụ hoàn chỉnh.

## 9.1 Ba nhánh hợp pháp: quyết định trước khi bấm phát

Chương 7 đã chứng minh từng bước: giữ lại cốt truyện và lời thoại của phim người khác, dù đổi bối cảnh và đổi tên, là giữ lại chính phần được luật bản quyền bảo hộ — tác phẩm phái sinh chỉ được tạo khi chủ sở hữu quyền cho phép [S1]; lời thoại là vùng tòa so sánh rõ ràng nhất khi xét tính giống nhau [S2]; kể cả trình tự cảnh, dựng lại đúng từng cảnh như phim gốc cũng có thể thành yếu tố được bảo hộ theo án lệ Metcalf v. Bochco [S3]. Điều khoản dịch vụ của các nền tảng phim ngắn như NetShort chặn luôn đường tắt kỹ thuật: người dùng chỉ nhận giấy phép cá nhân phi thương mại, một thiết bị, có thể thu hồi (mục 5.1), kèm lệnh cấm sao chép, chuyển thể, tạo phái sinh và công khai nội dung nền tảng (mục 11.2) [S4]. Vì vậy giai đoạn một không bắt đầu bằng câu "dùng công cụ nào", mà bằng câu "đầu vào nào được phép". Dự án quy về ba nhánh, và mỗi nhánh định đoạt toàn bộ những gì phía sau.

Ranh giới ấy không phải nhận định hôm nay mới có. Thẩm phán Leon Yankwich, trong vụ Cain v. Universal Pictures Co., 47 F.Supp. 1013 (S.D.Cal. 1942) — tranh chấp giữa tiểu thuyết "Serenade" của James M. Cain và phim "When Tomorrow Comes", khởi nguồn từ cảnh hai nhân vật trú bão trong một nhà thờ — đã lần đầu đưa học thuyết *scènes à faire* (tình huống chuẩn mực mà thể loại buộc phải có) vào luật bản quyền Mỹ [S22]. Bài học cho dự án: cốt truyện chung và tình huống chuẩn không ai độc quyền được, nhưng chuỗi cảnh và các chi tiết biểu hiện cụ thể vẫn có thể được bảo hộ — đúng ranh giới mà bài toán "lấy nhịp kịch, đổi chi tiết" của chuyển thể ở mục 9.3 phải canh.

Nhánh A — nghiên cứu nội bộ, và hãy gọi đúng tên: nhánh rủi ro cao nhất về điều khoản dịch vụ. ToS của NetShort không có dòng nào cấm tên riêng việc quay màn hình, nhưng bản thu rơi vào vùng điều khoản siết chặt: giấy phép chỉ cho mục đích cá nhân phi thương mại trên một thiết bị, có thể thu hồi (mục 5.1); cấm sao chép, chuyển thể, tạo phái sinh và công khai nội dung nền tảng (mục 11.2); cấm tuyệt đối kiếm tiền từ dịch vụ (mục 9.2); tải xuống không tạo quyền sở hữu (mục 6.2) [S4]. Bản thu phân tích sống nhờ kỷ luật, không nhờ khe hở điều khoản, với một mục đích: nắm nhịp kịch và cấu trúc thể loại. Không khung hình, âm thanh hay câu thoại nào của bản thu được đưa vào sản phẩm; không dùng khung hình gốc làm ảnh mốc; không đăng lên kênh chung; xóa bản thu ngay khi bản phân tích được duyệt và ghi việc xóa vào hồ sơ [S4]. Khuyến nghị cho đội sản xuất: nhánh A là phương án cuối khi chưa thương lượng được quyền; mặc định, đi nhánh B.

Nhánh B — nguồn có quyền. Đối tác bản quyền cung cấp kịch bản, bản mô tả cảnh hoặc beat sheet của bản gốc tham chiếu, kèm giấy phép bằng văn bản cho phép chuyển thể và khai thác thương mại. Đây là con đường chính của dự án. Điều kiện sống còn: giấy tờ phải ghi rõ phạm vi — được làm lại, phát hành kênh nào, thời gian nào — và được nạp vào bảng LicenseRecord của sổ cái ngay từ ngày đầu (Chương 8). Đối tác hứa bằng lời nhưng không đưa được giấy tờ thì coi như dự án chưa có quyền, đội sản xuất quay về nhánh A hoặc C.

Nhánh C — nguyên bản. Bạn không phân tích từng tập bản gốc tham chiếu, chỉ học cấu trúc thể loại từ nguồn công khai: synopsis chính thức trên trang phim, danh mục trope công bố trong các hướng dẫn sáng tác [S6]. Kịch bản viết hoàn toàn mới theo thủ tục phòng sạch ở Chương 7 (mục 7.2.3): tách người phân tích khỏi người viết, đặc tả chỉ gồm trope chung và hàm tình tiết, đổi đủ năm trục nhận diện, soát chéo chi tiết trùng [S5]. Đừng đọc thủ tục này như tấm khiên: clean-room sinh ra trong luật phần mềm, nơi giá trị chứng minh của nó vốn đã bị giới hạn; với phim, nơi việc "tiếp cận" nguyên mẫu gần như không tránh khỏi, nó mua hai thứ thật — giảm xác suất tương đồng và chứng minh nỗ lực độc lập — không mua sự miễn trừ; giới hạn đầy đủ ở Chương 7. Nhánh C tốn công viết nhất, cho hồ sơ phòng thủ tốt nhất trong ba nhánh — tốt nhất có thể, không phải chắc chắn.

Bảng 9.1. So sánh ba nhánh đầu vào của giai đoạn phân tích

| Nhánh | Đầu vào được phép | Đầu ra dùng để làm gì | Rủi ro chính cần quản |
| --- | --- | --- | --- |
| A — nghiên cứu nội bộ | Bản quay màn hình tập gốc | Học beat, cấu trúc; không vào sản phẩm | Rủi ro cao: xung đột giấy phép phi thương mại (mục 5.1, 11.2) [S4]; mặc định đi nhánh B |
| B — nguồn có quyền | Kịch bản hoặc bản mô tả có giấy phép văn bản | Toàn bộ pipeline sản xuất | Giấy phép thiếu phạm vi; bằng chứng không được lưu |
| C — nguyên bản | Synopsis công khai, danh mục trope | Kịch bản mới hoàn toàn | Sao chép nhầm chi tiết đặc trưng [S3]; hồ sơ phòng thủ tốt nhất nhưng không phải lá chắn tuyệt đối [S5] |

Quy tắc chung khép mục này: mọi bản phân tích được dán nhãn nhánh ngay trong sổ cái; từ khâu sinh ảnh trở đi, pipeline chỉ tiêu thụ đầu vào nhánh B hoặc C, đầu ra nhánh A chỉ phục vụ học. Câu hỏi "cảnh này dựa trên nguồn nào" phải trả lời được bằng một dòng LicenseRecord, không phải bằng trí nhớ.

Ba nhánh trên định đoạt đầu vào; phần đầu ra cũng đã có khung pháp lý riêng ở Việt Nam gồm bốn văn bản, chi tiết đầy đủ ở Chương 7. Về quảng bá: từ 01/01/2026, Điều 23 Luật Quảng cáo — sửa đổi bởi Luật 75/2025/QH15, chi tiết tại Nghị định 342/2025/NĐ-CP — áp cho quảng cáo trên mạng đưa bản chuyển thể tới người xem: phải có dấu hiệu nhận diện quảng cáo, kèm nghĩa vụ kê khai, nộp thuế, và gỡ vi phạm trong 24 giờ [S23]. Về nhãn AI: từ 01/3/2026, Điều 11 Luật Trí tuệ nhân tạo 134/2025/QH15 cùng Nghị định 142/2026/NĐ-CP buộc âm thanh, hình ảnh, video do AI tạo phải mang đánh dấu kỹ thuật máy đọc được, kèm nhãn hiển thị khi nội dung mô phỏng người thật — với phim, nhãn ở đầu, cuối, danh đề hoặc dòng mô tả [S24]. Giấy phép chuyển thể của nhánh B không miễn hai nghĩa vụ này; kịch bản ở mục 9.3 là mắt xích AI đầu tiên của dây chuyền, nên chúng thuộc danh mục quyết định của giai đoạn hai, không đợi tới khâu phát hành.

## 9.2 Bước một: biến tập phim thành dữ liệu bằng Gemini

### Model đọc video bằng gì

Trước khi viết prompt, hãy biết công cụ đang cầm hoạt động thế nào, vì đặc tính của nó định hình cách kiểm tra kết quả. Theo tài liệu chính thức của Google, model Gemini nhận video và xử lý đồng thời hình ảnh, âm thanh; ở chế độ mặc định, model lấy mẫu một khung hình mỗi giây cộng toàn bộ âm thanh — một tập hai phút được "đọc" bằng khoảng 120 khung hình rời và hai phút thoại, tốn khoảng 12.000–36.000 token tùy độ phân giải, tương đương 100–300 token mỗi giây [S7]. Model hỗ trợ hỏi theo mốc phút:giây, nền tảng để ép nó xuất bảng có timecode [S7]. Hai giới hạn phải nhớ. Lấy mẫu một khung hình mỗi giây có thể bỏ sót hành động nhanh, theo lời cảnh báo của tài liệu; cảnh đánh nhau, té nước vì thế là vùng dữ liệu mỏng nhất [S7]. Cửa sổ ngữ cảnh một triệu token xử lý được tới gần ba giờ video ở độ phân giải thấp, nhưng độ chính xác giảm dần theo độ dài, nên quy trình phân tích theo từng tập [S7]. Tệp nhỏ nhúng thẳng vào yêu cầu; tệp lớn gửi qua File API — giới hạn 20 GB mỗi dự án bản trả phí, 2 GB bản miễn phí, tệp giữ 48 giờ [S7]. Thông số ghi nhận tại thời điểm tháng 11/2026.

### Prompt phân tích đầy đủ

Đầu ra mục tiêu của giai đoạn một là bốn lớp dữ liệu lồng nhau. Story beat (nhịp kịch) trả lời "tập vận hành ra sao"; scene (cảnh) trả lời "chuyện xảy ra ở đâu, khi nào"; shot (cú quay) trả lời "camera làm gì"; dialogue (thoại) trả lời "ai nói gì, để làm gì". Mỗi lớp một bảng, gắn timecode để đối soát. Cột loại cú treo trong bảng Story Beats lấy từ bốn hình dạng cliffhanger mà các hướng dẫn thể loại khuyên xoay vòng: hé lộ, đảo ngược, hạn chót, xâm nhập [S10]. Prompt dùng cho cả hai nhánh: nhánh A vào bằng tệp video; nhánh B thay bằng kịch bản hoặc bản mô tả của đối tác bản quyền.

```
Bạn là giám sát kịch bản (script supervisor) của một dự án chuyển thể phim ngắn dọc bằng AI.
Nhiệm vụ: biến tập phim đính kèm thành dữ liệu có cấu trúc. Bạn KHÔNG bình luận,
KHÔNG đánh giá, KHÔNG sáng tạo.

QUY TẮC CHỐNG BỊA
1. Mọi dòng kết quả phải gắn mốc thời gian mm:ss tính từ đầu tập.
2. Chỉ ghi những gì bạn thấy hoặc nghe trực tiếp. Không chắc thì ghi "KHÔNG RÕ".
3. Không suy diễn cốt truyện; không đặt tên nhân vật ngoài tên được nghe hoặc
   hiện trên màn hình.
4. Mỗi lần khung hình cắt là một ranh giới shot; các mốc timecode của bảng Shots
   phải nối tiếp, không hổng, không chồng lấn.

XUẤT BỐN BẢNG

BẢNG 1 — STORY BEATS
| STT | Bắt đầu–Kết thúc | Nhịp (móc câu / leo thang / cú ngoặt / cú treo) |
Chức năng tình tiết, viết một câu, không nêu tên riêng | Cảm xúc chủ đạo |
Loại cú treo (hé lộ / đảo ngược / hạn chót / xâm nhập; bỏ trống nếu không có) |

BẢNG 2 — SCENES
| STT | Thời gian | Địa điểm | Thời điểm trong truyện | Nhân vật xuất hiện |
Cảnh này làm thay đổi điều gì | Vào cảnh và rời cảnh bằng gì |

BẢNG 3 — SHOTS
| STT | Thời gian | Cỡ cảnh (ECU / CU / MCU / MS / WS / insert) | Góc máy |
Chuyển động camera | Nhân vật trong khung | Hành động |
Nhân vật nhìn hoặc di chuyển về hướng nào |

BẢNG 4 — DIALOGUE
| STT | Thời gian | Người nói | Nội dung nguyên văn | Số từ | Chức năng của câu
(đe dọa / vạch trần / hứa hẹn / xin thông tin / kéo xúc cảm) |
Người nói có chính diện trong khung không |

KIỂM SOÁT CUỐI BÀI
Đếm và báo: tổng số beat, số cảnh, số shot, số câu thoại. Nếu một con số không khớp
số dòng của bảng tương ứng, liệt kê ở mục "BẤT NHẤT QUÁN" kèm vị trí nghi ngờ.
```

### Bốn cách kiểm tra AI "bịa"

Một mô hình ngôn ngữ được giao việc mô tả video sẽ điền đầy mọi ô trống bằng chi tiết "hợp lý về mặt kịch", kể cả khi nó không thực sự thấy — thói quen này là ảo giác, và kinh nghiệm sản xuất phim dọc AI đã ghi nhận sớm rằng mô hình sẽ bịa khi không được cho đặc tả cứng [S8]. Bốn biện pháp dưới đây là bắt buộc trước khi bản phân tích được coi là đáng tin.

Rà timecode ngẫu nhiên: rút năm dòng bất kỳ từ mỗi bảng, tua tới đúng mốc và đối chiếu từng chi tiết; quá một dòng lệch trong năm thì cả bảng chưa đạt, chạy lại với yêu cầu chặt hơn. Khớp số đếm: prompt buộc model tự đếm tổng số beat, cảnh, shot, câu thoại; bảng Shots có mười bốn dòng mà phần kiểm soát báo mười sáu là có chỗ bịa hoặc sót. Kiểm tra phủ liền mạch: mốc timecode của bảng Shots phải nối tiếp phủ trọn tập, không hổng, không chồng lấn; khoảng hổng thường đúng chỗ model bỏ sót, hãy tua thẳng tới đó. Chạy hai lần độc lập trong hai cuộc hội thoại riêng rồi so khác biệt: dòng chỉ có trong một bản là đáng ngờ nhất — kỹ thuật kiểm tra nội bộ, chưa có chuẩn bên ngoài. Cuối cùng, rà kỹ vùng mỏng dữ liệu: hành động nhanh, thoại nhỏ, chuyển cảnh gắt [S7].

Bản phân tích đã qua kiểm tra được chuẩn hóa thành JSON hoặc CSV theo schema Scene/Shot của sổ cái, kèm nhật ký sinh (*generate log*) ghi model, phiên bản, ngày chạy, người chạy và nhánh hợp pháp — đúng quy ước dữ liệu của Chương 8.

## 9.3 Bước hai: dựng kịch bản mới bằng ChatGPT

Công cụ của bước này là ChatGPT, với model GPT-6.1 Sol của OpenAI, đơn giá 2/10 USD mỗi triệu token (vào/ra) tại thời điểm tháng 11/2026 [S25] — vừa sức cho việc phân tích kịch bản cỡ lớn cũng như lượt viết kịch bản của mục này. Nếu cần hạ chi phí khối lượng lớn, dùng GPT-6 Luna (0,10/0,50 USD mỗi triệu token), model thay GPT-5 nano mà OpenAI đã đưa vào danh sách ngừng phục vụ từ 11/12/2026 [S25]; chi phí đầy đủ ở Chương 19.

### Đầu vào: bản đặc tả chức năng, không phải phim gốc

ChatGPT chỉ được chạm vào đầu vào đã qua hai cửa. Cửa một, lọc pháp lý: từ bản phân tích của giai đoạn một, bỏ toàn bộ chi tiết biểu hiện — tên nhân vật, đạo cụ ký, câu thoại nguyên văn, món đồ đặc trưng — chỉ giữ hàm tình tiết ("mở bằng nhân vật bị hạ nhục công khai, kết bằng quyết định trả thù") và trope thuộc danh mục trắng của Chương 7. Giữ chức năng từng câu thoại mà bỏ nguyên văn là yêu cầu pháp lý, vì lời thoại là vùng rủi ro cao nhất [S2]. Cửa hai, hồ sơ thế giới mới: đổi đủ năm trục nhận diện — tên, quốc gia và địa điểm, nghề nghiệp, thời đại, cấu trúc quan hệ — và đừng quên bài học Metcalf: đảo thứ tự triển khai một số cảnh, vì trình tự cũng là thứ có thể được bảo hộ [S3].

### Prompt dựng kịch bản đầy đủ

```
Bạn là biên kịch phim ngắn dọc. Viết kịch bản tập mới từ bảng đặc tả chức năng
bên dưới. Đây là chuyển thể chức năng, không phải sao chép: bạn không được biết
và không được hỏi về bất kỳ tác phẩm gốc nào.

ĐẦU VÀO
1. Bảng chức năng tình tiết: mỗi dòng gồm số tập, chức năng mở, chức năng kết,
   loại cú treo.
2. Danh mục trope thể loại được phép dùng (bảng trope trắng).
3. Hồ sơ thế giới mới: bối cảnh, nghề nghiệp, tên và quan hệ nhân vật — đã đổi
   đủ năm trục (tên, quốc gia/địa điểm, nghề nghiệp, thời đại, cấu trúc quan hệ).

QUY TẮC SẢN XUẤT AI
- Thoại: mỗi dòng tối đa 20 từ; viết theo chức năng của câu, không dùng lại câu
  chữ của bất kỳ nguyên mẫu nào, không dịch lại thoại gốc.
- Mỗi tập 1,5–3 phút, 2–4 cảnh; mở bằng xung đột trong 5 giây đầu; kết bằng cú
  treo cắt ngay trước khi câu hỏi được trả lời.
- Mỗi cảnh tối đa hai nhân vật nói chính diện; nhân vật thứ ba chỉ nói off-screen
  hoặc qua điện thoại.
- Cấm viết cảnh đông người và hành động mạnh (đánh nhau, té nước, tai nạn, vật
  bay); thay bằng gợi ý trước, phản ứng, hoặc hậu quả tĩnh sau đó.
- Thoại dài hơn hai câu phải tách thành hai shot, xen shot phản ứng ở giữa.
- Mỗi cảnh ghi một dòng "dàn cảnh an toàn AI": ai chính diện, ai quay lưng hoặc
  qua vai, ai ngoài khung, không gian dàn theo chiều sâu ra sao.

ĐẦU RA
- Kịch bản theo mẫu: [CẢNH — địa điểm, trong/ngoài, thời gian], tiếp theo là từng
  shot ghi cỡ cảnh và góc máy, kèm thoại gắn mã shot.
- Bảng kiểm cuối bài: mỗi tập có móc câu và cú treo; tổng từ thoại mỗi tập; số
  cảnh đông người (phải bằng 0); mỗi chức năng tình tiết được cảnh nào đáp ứng;
  cam kết không trùng chi tiết đặc trưng của nguyên mẫu (tên, đạo cụ ký, món đồ
  riêng).
```

### Quy tắc thoại ngắn

Thể loại này khép sẵn số đo. Chuẩn phụ đề khung dọc tính bằng ký tự chứ không bằng từ: khoảng 25 ký tự một dòng, tối đa hai dòng theo chuẩn Netflix, ba dòng theo hướng dẫn BBC cho màn hình dọc [S20] — chỉ vừa chừng tám đến chín từ mỗi lần hiện chữ. Câu thoại vì thế phải ngắn; trần viết của quy trình là 20 từ một câu, không phải để vừa một lần hiện phụ đề, mà vì ở tốc độ nói khoảng ba từ mỗi giây, một câu hai mươi từ đã dài khoảng bảy giây, vượt trần hai đến năm giây của beat hành động [S13], buộc phải tách thành hai shot, hai lần hiện phụ đề. Một tập 90 giây chứa khoảng 180–360 từ thoại; mỗi tập 2–4 cảnh; hai người trong xung đột là đơn vị tự nhiên của khung dọc [S9]. Hai lý do nữa từ phía sản xuất. Khóa thoại trước khi tạo hình: đổi lời sau này đồng nghĩa làm lại phần khớp môi, nên thoại chốt ở giai đoạn này, không phải ở phòng dựng [S14]. Và nhịp phần thưởng: mỗi tập cần ít nhất một payoff nhỏ và cú treo cắt trước đáp án [S11][S12].

### Ba cái bẫy cảnh và cách viết thay thế

Bẫy thứ nhất là cảnh đông người. Công nghệ khớp khẩu hình hoạt động tốt nhất với một người quay mặt chính diện, dễ sinh lỗi khi nhiều người cùng trong khung [S15]; nhiều công cụ lip-sync chỉ xử lý một khuôn mặt mỗi lượt chạy [S16]. Quy tắc viết: mỗi cảnh tối đa hai nhân vật nói chính diện; nhân vật thứ ba nói off-screen hoặc qua điện thoại; đám đông chỉ ở medium shot trở lên, không cần nói; hai nhân vật chính dàn theo chiều sâu, một trước một sau, vì khung 9:16 không vừa hai người đứng cạnh ngang [S18].

Bẫy thứ hai là hành động mạnh: đánh nhau, té nước, tai nạn, vật bay qua khung. Đây là vùng yếu nhất của các model sinh video theo kinh nghiệm cộng đồng, chưa được xác nhận bằng tài liệu chính thức; khâu phân tích cũng mỏng dữ liệu vì Gemini lấy mẫu một khung hình mỗi giây [S7]. Quy tắc mặc định là cấm, viết thay bằng "gợi ý trước — cắt — hậu quả sau": cận bàn tay giơ cao, cắt, cận mặt người kia giật mình, rồi một shot tĩnh khoe vết bẩn trên áo. Hậu quả kể thay cho động tác.

Cấm tuyệt đối, tuy nhiên, lại đẩy biên kịch vào thế chết ở những cảnh thể loại buộc phải có một cái tát, một cú ngã. Quy tắc mặc định vì thế đi kèm một ngoại lệ có kiểm soát — do người phụ trách kịch bản quyết và ghi vào dòng shot list, không giao cho model tự mở. Bốn điều kiện: tách thành chuỗi shot đơn, mỗi shot đúng một động tác; mỗi shot chỉ một nhân vật rõ nét, không shot nào chứa hai người chạm nhau trọn khung; ưu tiên góc xa hoặc insert che phần tiếp xúc, chỉ thấy bàn tay và gò má; chấp nhận ngân sách reshoot gấp rưỡi đến gấp đôi. Cú tát trong cảnh kịch tính đô thị mà Chương 13 dựng thành prompt đi đúng ngoại lệ này: ba shot, mỗi shot một động tác.

Bẫy thứ ba là cận mặt nói dài. Khung dọc sống bằng khuôn mặt, nhưng dồn đoạn thoại dài vào một shot cận khiến khớp môi trôi theo thời lượng. Ba công cụ thay thế, xếp theo mức tiết kiệm tăng dần. Shot/reverse-shot là chuỗi shot đơn xen kẽ giữa hai người, mỗi shot một người chính diện — trụ cột cảnh đối thoại mà Chương 2 đã trình bày [S17]. Over-the-shoulder quay qua vai người nghe: người nói vẫn chính diện, khớp khẩu hình chỉ xử lý một khuôn mặt. Thoại off-screen đưa người nói ra khỏi khung — điện thoại, tiếng ngoài cửa, giọng độc thoại — thoát sạch khẩu hình nhưng phải tiết chế, kẻo tập phim thành "phim radio". Kèm theo là quy tắc dàn dựng chiều sâu: viết bối cảnh có sẵn bậc thang — quầy, bàn, bậc cửa — để hai nhân vật nằm trước sau trong khung thay vì cạnh nhau [S18].

## 9.4 Bước ba: shot list chuẩn cột

Shot list (danh sách phân cảnh) là bản hợp đồng giữa kịch bản và xưởng: chặt mỗi cảnh thành những đơn vị sinh được, gán thông số máy quay, và trở thành dòng dữ liệu Shot trong sổ cái. Bảng dưới đây là bộ cột bắt buộc; cột nào điền lúc nào ghi ngay trong bảng, các cột sản xuất điền dần từ bước 3a của GĐ3 tới các cổng QC.

Bảng 9.2. Bộ cột bắt buộc của shot list

| Cột | Ghi gì | Điền lúc nào |
| --- | --- | --- |
| ID shot (shot_id) | Mã {PHIM}-{TẬP}-{CẢNH}-{SHOT} theo quy ước Chương 14, gọi tắt phần SH | Lập bảng |
| Số cảnh | Cảnh 1, cảnh 2… | Lập bảng |
| Cỡ cảnh | ECU, CU, MCU, MS, WS, insert | Lập bảng |
| Góc máy | Ngang mắt, ngước, cúi, qua vai | Lập bảng |
| Chuyển động camera | Tĩnh, đẩy, kéo, lia, đi theo | Lập bảng |
| Nhân vật trong khung | Tên từng người | Lập bảng |
| Hành động | Một câu, nhìn thấy được trên hình | Lập bảng |
| Thoại | Mã câu thoại gắn shot; bỏ trống nếu không có | Lập bảng |
| Hướng nhìn, di chuyển | Trái/phải khung, vào/ra | Lập bảng |
| Thời lượng mục tiêu | Số giây đề xuất khi viết kịch bản | Lập bảng |
| Thời lượng chốt | Khóa sau animatic; lệch mục tiêu ghi lý do | Sau GĐ4 |
| Ghi chú continuity | Trạng thái cuối shot: trang phục, đạo cụ | Lập bảng; rà sau mỗi lần sinh lại |
| Tài sản dùng | Mã nhân vật, đạo cụ, plate, ảnh mốc — trỏ về sổ cái (Chương 8) | Sau bước 3a của GĐ3 |
| Model và seed | Tên model, mã seed | Sau GĐ6 |
| Trạng thái | draft / locked / approved | Từng bước khóa |
| Kết quả QC | Đạt hoặc trả về kèm mã lỗi | Từng cổng phát hành (Chương 15) |

Ba nhóm cột làm nên giá trị quản trị của bảng. Hướng nhìn và di chuyển giữ trục 180 độ giữa các shot liên tiếp, chỗ người làm phim AI "trồng" tín hiệu nhất quán mà model không tự có [S19]. Cặp thời lượng mục tiêu–chốt ép nhịp từng shot vào dải hai đến năm giây: mục tiêu sinh cùng kịch bản, chốt chỉ tồn tại khi animatic khóa nhịp ở GĐ4, mọi chênh lệch là một quyết định có người ký. Tài sản dùng nối mỗi dòng về sổ cái. Trạng thái và kết quả QC nối bảng vào cơ chế khóa: shot phải rời draft mới được sinh ảnh; mở lại shot đã locked phải ghi lý do vào nhật ký kiểm toán (Chương 8); kết quả QC ghi theo ba cổng phát hành của Chương 15 — kỹ thuật, kinh doanh–thẩm mỹ, quyền và tuân thủ. Đừng nhầm với "QC ba lớp" của các studio hoạt hình — ba tầng review trong một khâu (Chương 2). Lập bảng thuộc về kỹ sư prompt; đạo diễn AI ký approved.

Ví dụ dưới đây lấy từ cảnh "Quầy số 7", tập một của một dự án chuyển thể kịch tính đô thị — nhân vật giấu thân phận bị sỉ nhục tại quầy trước mặt người thân của kẻ thua cuộc — viết theo nhánh C: hàm tình tiết giữ nguyên, tên, bối cảnh, đạo cụ, thoại viết mới hoàn toàn. Mã phim ví dụ là SB; Bình, Dũng, Lan, Trâm lần lượt là CHAR-SB01 đến CHAR-SB04. Bảng 9.3 trình bày khoảng 40 giây đầu ở trạng thái sau vòng QC đầu.

Bảng 9.3. Shot list ví dụ — cảnh "Quầy số 7", tập 1 (khoảng 40 giây đầu)

| ID shot | Cỡ cảnh | Góc máy | Máy quay | Nhân vật | Hành động | Thoại | Hướng nhìn | Giây (mục tiêu / chốt) | Tài sản dùng | Kết quả QC | Continuity |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SB-E01-S01-SH01 | WS | Ngang mắt | Tĩnh | Bình, Dũng | Bình trước quầy xe, Dũng phía sau | — | Vào quầy (về phía Dũng) | 4 / 4 | CHAR-SB01, CHAR-SB02; plate quầy 7 | Đạt | Đồng phục Dũng áo xanh |
| SB-E01-S01-SH02 | MCU | Ngang mắt | Tĩnh | Dũng | Cười khẩy, quét mắt trang phục của Bình | "Anh nhìn chiếc xe này đâu có nổi." | Nhìn phải | 4 / 4 | CHAR-SB02 | Đạt | — |
| SB-E01-S01-SH03 | CU | Ngước nhẹ | Tĩnh | Bình | Mặt Bình thản, đặt tờ giấy lên mặt kính | "Giao xe trong tuần này nhé." | Nhìn trái | 4 / 4 | CHAR-SB01 | Trả về 1 lần (nhìn lệch), đạt vòng 2 | Giữ trục: Bình luôn nhìn trái |
| SB-E01-S01-SH04 | Insert | — | Tĩnh | — | Bàn tay đặt thẻ kim loại xám lên kính | — | — | 2 / 2 | Prop thẻ titan không tên | Đạt | Đạo cụ ký của bản làm lại |
| SB-E01-S01-SH05 | OS | Qua vai Bình | Tĩnh | Dũng | Ngừng cười, nhìn xuống thẻ | "Thẻ gì mà trắng tinh thế?" | Nhìn xuống | 4 / 4 | CHAR-SB02; vai CHAR-SB01 | Đạt | Một khuôn mặt cần khớp khẩu hình |
| SB-E01-S01-SH06 | MCU | Ngang mắt | Tĩnh | Lan | Kéo tay áo Dũng, liếc Bình | — | Nhìn phải | 5 / 4 | CHAR-SB03 | Đạt | Cùng bên trục với Dũng; chốt ngắn hơn mục tiêu (shot phản ứng) |
| SB-E01-S01-SH07 | MS | Ngang mắt | Tĩnh | Bình | Rút tay, cúi đầu; điện thoại rung trong túi | "Thôi, để xe đó." | Nhìn xuống | 5 / 5 | CHAR-SB01 | Đạt | — |
| SB-E01-S01-SH08 | Insert | — | Tĩnh | — | Màn hình: cuộc gọi đến từ "Tổng phòng kinh doanh"; Bình bật loa ngoài | Giọng trong loa: "Chủ tịch ơi, hồ sơ chờ anh ký ạ." | — | 4 / 4 | Prop điện thoại; giao diện cuộc gọi | Đạt | Thoại qua loa điện thoại để Dũng, Lan nghe |
| SB-E01-S01-SH09 | MS | Ngước | Tĩnh | Trâm (quản lý) | Chạy ra từ cửa kính, cúi chào sâu | — | Về phía Bình (trái) | 4 / 4 | CHAR-SB04; plate cửa kính | Đạt | Cúi chào thay lời sau tiếng loa SH08 |
| SB-E01-S01-SH10 | CU | Ngang mắt | Đẩy nhanh | Dũng | Sững người, mồ hôi lan tới thái dương | — | Nhìn xuống | 4 / 4 | CHAR-SB02 | Đạt | Cắt trước khi Bình giải thích; đẩy nhanh theo Chương 13 |

Hãy đọc bảng này như đọc một hợp đồng, vì nó sẽ bị tính giá theo từng dòng. SH03 và SH06 giữ trục: Bình luôn nhìn trái khung, Dũng và Lan luôn nhìn phải [S19]. SH05 chọn góc qua vai, giảm số khuôn mặt cần khớp khẩu hình xuống một; cả cảnh chỉ hai người nói trên hình, Bình và Dũng, đúng trần "hai người nói chính diện một cảnh"; giọng văn phòng SH08 đi qua loa điện thoại, kênh dành cho nhân vật thứ ba. Cột continuity ghi trạng thái cuối mỗi shot — áo của Dũng, thẻ titan trên kính — để các shot sau khớp vào. Trước khi đóng bảng, kiểm khả thi bằng tay: mỗi câu đọc theo ba từ mỗi giây rồi so thời lượng chốt. Câu dài nhất là giọng văn phòng SH08, chín từ, khoảng ba giây, vừa trọn trong shot bốn giây; câu kế tám từ ở SH02; các câu còn lại sáu từ trở xuống. Cả mười shot trong dải hai đến năm giây, tổng 39 giây, trung bình 3,9 giây — trong dải trung bình 2,5–4 giây mà phân tích phim dọc khuyến nghị, chậm hơn mức 2,31 giây đo trên ReelShort nhưng hợp lý cho cảnh mở màn [S21]; nhịp cắt không phải đồng hồ, shot gánh beat cảm xúc được phép dài hơn [S13]. Cú treo ở SH10: cắt trước khi Bình giải thích [S11]. Shot list này cùng hai prompt sẽ vào thư viện prompt của Chương 20 dạng biểu mẫu điền sẵn.

### Tóm tắt chương

Hai giai đoạn đầu của dây chuyền chín giai đoạn quyết định đồng thời quyền pháp lý và chất lượng kịch. Ba nhánh hợp pháp — nghiên cứu nội bộ, nguồn có quyền, nguyên bản — được chọn và dán nhãn trước khi bấm phát bản gốc tham chiếu: nhánh A là phương án cuối, sống trên rủi ro điều khoản dịch vụ; từ khâu sinh ảnh, pipeline chỉ ăn đầu vào nhánh B hoặc C. Gemini biến một tập hai phút thành bốn lớp dữ liệu có timecode với khoảng 12.000–36.000 token, nhưng bản phân tích chỉ đáng tin sau bốn phép kiểm tra chống bịa. ChatGPT dựng kịch bản mới theo quy tắc cứng: thoại tối đa 20 từ một câu, tối đa hai người nói chính diện mỗi cảnh, cấm cảnh đông người; hành động mạnh chỉ mở theo ngoại lệ có kiểm soát — chuỗi shot đơn, một động tác mỗi shot, góc xa, reshoot cao. Shot list chuẩn cột chốt tất cả thành hợp đồng giữa kịch bản và xưởng, với ID shot, trục 180 độ, thời lượng chốt, tài sản dùng, continuity, trạng thái khóa và kết quả QC. Khi dòng shot cuối được đánh dấu approved, bài toán khó nhất mới bắt đầu: biến từng dòng thành hình ảnh khán giả nhận ra là cùng một người qua mọi shot — việc của chương tiếp theo.

### Nguồn chương

[S1] US Copyright Office — Circular 14: Copyright in Derivative Works and Compilations — https://www.copyright.gov/circs/circ14.pdf (ngày truy cập 29/11/2026)
[S2] DLA Piper — Substantial Similarity in Copyright (extrinsic test, lời thoại) — https://www.dlapiper.com/en/insights/publications/intellectual-property-news/2022/ipt-news-q4-2020/substantial-similarity-in-copyright (ngày truy cập 29/11/2026)
[S3] CourtListener — Metcalf v. Bochco, 9th Cir. — https://www.courtlistener.com/opinion/7105824/metcalf-v-bochco/ (ngày truy cập 29/11/2026)
[S4] NetShort — User Agreement (cập nhật 21/6/2024; mục 5.1 giấy phép phi thương mại, mục 6.2 tải xuống không tạo quyền sở hữu, mục 9.2 cấm kiếm tiền, mục 11.2 cấm phái sinh và công khai) — https://netshort.com/agreement/1?modelsType=0&language=en_US (ngày truy cập 29/11/2026)
[S5] John Marshall Journal of Information Technology & Privacy Law — Clean Room Procedure (NEC v. Intel) — https://repository.jmls.edu/jitpl/vol10/iss4/1 (ngày truy cập 29/11/2026)
[S6] Wattpad Creators — Werewolf Genre Guide (danh mục trope) — https://creators.wattpad.com/writing-resources/wattpad-tropes-and-genres/werewolf-genre-guide (ngày truy cập 29/11/2026)
[S7] Google AI for Developers — Gemini API: Video Understanding (1 FPS, token/giây, cửa sổ ngữ cảnh, File API 20 GB trả phí/2 GB miễn phí, giữ 48 giờ, mốc mm:ss) — https://ai.google.dev/gemini-api/docs/video-understanding (ngày truy cập 29/11/2026)
[S8] DEV Community — Keeping the Same Character Across AI Video Shots: A Short-Drama Workflow — https://dev.to/xinyue_zhan_35ea4c0965196/keeping-the-same-character-across-ai-video-shots-a-short-drama-workflow-o97 (ngày truy cập 29/11/2026)
[S9] SceneMixer — Vertical Short Drama Script Format (thoại ≤ 20 từ, 180–360 từ/tập, 2–4 cảnh) — https://scenemixer.com/guides/vertical-short-drama-script-format (ngày truy cập 29/11/2026)
[S10] Screenweaver — Short Drama Episode Structure: Hook, Turn, Cliffhanger (bốn loại cú treo) — https://www.screenweaver.ai/blog/short-drama-episode-structure (ngày truy cập 29/11/2026)
[S11] OpenMicrodrama — How to Write a Micro Drama Script (hook 3–5 giây, cú treo trước đáp án, paywall tập 8–12) — https://openmicrodrama.com/guides/writing-a-micro-drama-script (ngày truy cập 29/11/2026)
[S12] Maosika — Vertical Short Drama Script Handbook (nhịp phần thưởng) — https://www.maosika.com/blog/vertical-short-drama-script-handbook-2 (ngày truy cập 29/11/2026)
[S13] Montagea — AI Micro Drama Production: Vertical Video Workflow (beat hành động 3–5 giây) — https://montagea.com/blog/ai-micro-drama-vertical-video-workflow (ngày truy cập 29/11/2026)
[S14] Bottle Rocket Content — How to Lip Sync AI Video (khóa thoại trước khi tạo hình) — https://www.bottlerocketcontent.com/how-to-lip-sync-ai-video (ngày truy cập 29/11/2026)
[S15] Slator — How Innovation in AI Dubbing Is Solving Challenges in AI Lip-Syncing — https://slator.com/resources/innovation-ai-dubbing-solving-challenges-ai-lip-syncing (ngày truy cập 29/11/2026)
[S16] Prompt Architects — AI Video Lip Sync and Dialogue: What Each Model Documents (một khuôn mặt mỗi lượt) — https://prompt-architects.com/blog/310-dialogue-and-lip-sync-in-ai-video (ngày truy cập 29/11/2026)
[S17] Yale Film Analysis — Part 4: Editing (shot/reverse shot, eyeline match) — https://filmanalysis.yale.edu/editing (ngày truy cập 29/11/2026)
[S18] Cinevision — What Is a Vertical Drama? How Studios Produce One (dàn dựng chiều sâu, chừa chỗ phụ đề) — https://cinevision.ai/blogs/vertical-drama-production (ngày truy cập 29/11/2026)
[S19] Columbia Film Language Glossary — 180-Degree Rule — https://filmglossary.ccnmtl.columbia.edu/term/180-degree-rule (ngày truy cập 29/11/2026)
[S20] BBC — Subtitle Guidelines (9:16: tới 3 dòng, ~25 ký tự/dòng) — https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles (ngày truy cập 29/11/2026)
[S21] Seda Aktaş — "Compressed Time, Narrow Space: The Visual-Temporal Aesthetics of Mobile Microdrama on ReelShort", SAGE Journals (10/10/2026; ASL 2,31 giây) — https://journals.sagepub.com/doi/10.1177/20501579261497392 (ngày truy cập 29/11/2026)
[S22] Houston Law Review — Grounding the Scènes à Faire Doctrine (2023; án lệ scènes à faire đầu tiên, Cain v. Universal, 1942) — https://houstonlawreview.org/article/92128-grounding-the-scenes-a-faire-doctrine (ngày truy cập 29/11/2026)
[S23] Luật 75/2025/QH15 sửa Điều 23 Luật Quảng cáo (hiệu lực 01/01/2026) và Nghị định 342/2025/NĐ-CP (hiệu lực 15/02/2026) — https://thuvienphapluat.vn/chinh-sach-phap-luat-moi/vn/ho-tro-phap-luat/chinh-sach-moi/88658/quy-dinh-ve-quang-cao-tren-mang-tu-01-01-2026 ; https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-342-2025-nd-cp-468584.htm (ngày truy cập 29/11/2026)
[S24] Luật Trí tuệ nhân tạo 134/2025/QH15 (Điều 11, hiệu lực 01/3/2026) và Nghị định 142/2026/NĐ-CP (Điều 17–18, ban hành 30/04/2026) — https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Luat-Tri-tue-nhan-tao-2025-so-134-2025-QH15-679013.aspx ; https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Nghi-dinh-142-2026-ND-CP-huong-dan-Luat-Tri-tue-nhan-tao-696080.aspx (ngày truy cập 29/11/2026)
[S25] OpenAI — API Model Documentation & Deprecations (GPT-6.1 Sol 2/10 USD, GPT-6 Luna 0,10/0,50 USD mỗi triệu token; GPT-5 nano ngừng phục vụ từ 11/12/2026) — https://developers.openai.com/api/docs/deprecations (ngày truy cập 29/11/2026)
