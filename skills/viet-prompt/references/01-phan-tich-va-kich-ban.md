# Mẫu Prompt: Phân tích tập gốc (GĐ1), Kịch bản (GĐ2) và Fallback khẩu hình (GĐ5)

Nguồn trích xuất đầy đủ: `book/manuscript/ch09-phan-tich-kich-ban.md` (§9.2, §9.3) và `book/manuscript/ch20-prompt-library.md` (§20.2, §20.3, §20.5).

---

## 1. GĐ1 — Phân tích tập gốc thành 4 bảng dữ liệu (Gemini)

- **MỤC ĐÍCH:** Biến một tập gốc thành bốn bảng dữ liệu lồng nhau có timecode (`STORY BEATS`, `SCENES`, `SHOTS`, `DIALOGUE`).
- **ĐẦU VÀO:** Tệp video (Nhánh A — chỉ để phân tích nội bộ, không dùng làm asset) hoặc kịch bản/bản mô tả có quyền (Nhánh B — khuyến nghị mặc định).
- **PROMPT ĐẦY ĐỦ (tiếng Việt — bản chi tiết Chương 9 §9.2):**

```text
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

- **ĐẦU RA MONG ĐỢI:** Bốn bảng gắn timecode + mục `BẤT NHẤT QUÁN`, chuẩn hóa thành JSON/CSV theo schema `Scene`/`Shot`.
- **LỖI THƯỜNG GẶP:** Bịa thoại ở đoạn hành động nhanh (vùng lấy mẫu 1 khung/giây của Gemini); timecode hổng ở chuyển cảnh gắt; hai lần chạy lệch kết quả.
- **TIÊU CHÍ CHẤM (4 biện pháp chống bịa bắt buộc — Chương 9 §9.2):**
  1. Rà ngẫu nhiên 5 dòng mỗi bảng so trực tiếp với tập gốc (sai quá 1/5 dòng thì chạy lại).
  2. Số dòng từng bảng khớp đúng mục `KIỂM SOÁT CUỐI BÀI`.
  3. Mốc timecode bảng `SHOTS` phủ liên tục không hổng, không chồng lấn.
  4. Chạy 2 lần độc lập khi nạp kho lần đầu; chênh quá 1 dòng mỗi bảng thì chạy lần 3 và rà thủ công.

---

## 2. GĐ2 — Dựng kịch bản mới từ đặc tả chức năng (ChatGPT)

- **MỤC ĐÍCH:** Viết kịch bản tập mới từ bản đặc tả chức năng đã lọc pháp lý, không tiếp xúc tác phẩm gốc.
- **ĐẦU VÀO:** Bảng chức năng tình tiết (đã bỏ tên riêng, đạo cụ ký và thoại nguyên văn); bảng trope trắng; hồ sơ thế giới mới đã đổi đủ 5 trục (tên, quốc gia/địa điểm, nghề nghiệp, thời đại, cấu trúc quan hệ) và đảo trình tự một số cảnh.
- **PROMPT ĐẦY ĐỦ (tiếng Việt — bản chi tiết Chương 9 §9.3):**

```text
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
  bay); thay bằng gợi ý trước, phản ứng, hoặc hậu quả tĩnh sau đó. Chỉ khi bảng
  đặc tả có nhãn 'ngoại lệ hành động' mới dùng mô-típ chuỗi shot đơn + insert che.
- Thoại dài hơn hai câu phải tách thành hai shot, xen shot phản ứng ở giữa.
- Mỗi cảnh ghi một dòng "dàn cảnh an toàn AI": ai chính diện, ai quay lưng hoặc
  qua vai, ai ngoài khung, không gian dàn theo chiều sâu ra sao.

ĐẦU RA
- Kịch bản theo mẫu: [CẢNH — địa điểm, trong/ngoài, thời gian], tiếp theo là từng
  shot ghi cỡ cảnh và góc máy, kèm thoại gắn mã shot.
- Bảng kiểm cuối bài: mỗi tập có móc câu và cú treo; tổng từ thoại mỗi tập; số
  cảnh đông người (phải bằng 0); số cảnh hành động mạnh không qua nhãn ngoại lệ
  (phải bằng 0); mỗi chức năng tình tiết được cảnh nào đáp ứng; cam kết không trùng
  chi tiết đặc trưng của nguyên mẫu (tên, đạo cụ ký, món đồ riêng).
```

- **ĐẦU RA MONG ĐỢI:** Kịch bản 2–4 cảnh, 1,5–3 phút, tổng 180–360 từ thoại, mỗi câu thoại tối đa 20 từ (khớp phụ đề dọc ~25 ký tự/dòng và nhịp 2–5 giây/shot).
- **LỖI THƯỜNG GẶP:** Model hỏi ngược tên phim gốc (trả lời: chỉ có bảng đặc tả); câu thoại vượt 20 từ; tái sử dụng chi tiết nhận diện của nguyên mẫu.
- **TIÊU CHÍ CHẤM:** Cả ba bẫy đếm bằng 0 (cảnh đông người, hành động mạnh không có nhãn ngoại lệ, chi tiết đặc trưng trùng); mỗi dòng bảng chức năng có đúng một cảnh đáp ứng; mỗi câu thoại tối đa 20 từ; cú treo nằm ở cảnh cuối và cắt trước đáp án.

---

## 3. GĐ5 — Quyết định fallback khẩu hình 8 cấp (ChatGPT / Gemini)

- **MỤC ĐÍCH:** Đề xuất đúng một cấp fallback khi điểm lip-sync dưới ngưỡng 18/25 theo rubric 5 tiêu chí (người quyết cuối là Đạo diễn AI).
- **ĐẦU VÀO:** Điểm rubric 5 tiêu chí của shot; loại shot; lỗi gốc thuộc hình hay audio.
- **PROMPT ĐẦY ĐỦ (tiếng Việt):**

```text
Đề xuất đúng MỘT cấp fallback theo thang tăng chi phí: 1 đổi take; 2 đổi cỡ cảnh; 3 thoại off-screen;
4 reaction shot; 5 voice-over nội tâm; 6 che miệng; 7 viết lại thoại; 8 sinh lại shot. QUY TẮC:
tổng điểm từ 18/25 trở lên là đạt — không cần fallback; 14–17 đề xuất cấp thấp nhất có thể đạt,
hoặc chạy lại công cụ với tham số khác; dưới 14 đi lên theo cây tám cấp từ cấp 1, dừng ở cấp đầu
tiên chấm lại đạt từ 18/25, không nhảy cóc; lỗi thanh điệu hoặc đọc lúng túng là lỗi TTS — LUÔN
trả về GĐ5 làm lại bản ghi giọng, không cấp hình nào cứu được; shot là cận cao trào thì loại cấp 2.
Trình bày: cấp, lý do một câu, việc cần cập nhật (Defect, animatic, AudioTake).
```

- **ĐẦU RA MONG ĐỢI:** Một cấp duy nhất kèm một câu lý do và danh sách bản ghi cần cập nhật.
- **LỖI THƯỜNG GẶP:** Quên quy tắc lỗi TTS phải quay về GĐ5 sửa giọng; gợi ý sửa thoại nhưng không ghi `PromptVersion`.
- **TIÊU CHÍ CHẤM:** Đáp án gồm đúng một cấp, một câu lý do và danh sách cập nhật; mỗi lần leo cấp ghi một dòng `Defect`; chấm lại rubric đạt từ 18/25 mới đóng `Defect`.
