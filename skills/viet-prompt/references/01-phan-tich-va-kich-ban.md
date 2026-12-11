# Mẫu Prompt: Phân tích tập gốc (GĐ1), Kịch bản (GĐ2) và Fallback khẩu hình (GĐ5)

Nguồn trích xuất: `book/manuscript/ch20-prompt-library.md` (§20.2, §20.3, §20.5).

---

## 1. GĐ1 — Phân tích tập gốc (Gemini)

- **MỤC ĐÍCH:** Biến một tập gốc thành bốn bảng dữ liệu có timecode.
- **ĐẦU VÀO:** Tệp video (nhánh A — chỉ để phân tích nội bộ, không dùng làm asset) hoặc kịch bản có quyền (nhánh B — khuyến nghị mặc định).
- **PROMPT ĐẦY ĐỦ (tiếng Việt):**

```text
Biến tập phim đính kèm thành dữ liệu có cấu trúc; KHÔNG bình luận, KHÔNG sáng tạo. Mọi dòng gắn
mốc mm:ss; chỉ ghi cái thấy hoặc nghe được, không chắc ghi 'KHÔNG RÕ'; không suy diễn; mốc Shots
nối tiếp không hổng. Xuất bốn bảng: STORY BEATS (nhịp, chức năng, cảm xúc, cú treo); SCENES (địa
điểm, nhân vật, thay đổi điều gì, vào–rời); SHOTS (cỡ, góc, chuyển động máy, hành động, hướng
nhìn); DIALOGUE (người nói, nguyên văn, số từ, chính diện). Cuối bài, tổng bốn con số số dòng;
bảng nào lệch tổng thì ghi vào mục BẤT NHẤT QUÁN.
```

- **ĐẦU RA MONG ĐỢI:** Bốn bảng gắn timecode cùng mục `BẤT NHẤT QUÁN`; chuẩn hóa JSON/CSV.
- **LỖI THƯỜNG GẶP:** Bịa thoại ở đoạn hành động nhanh (vùng lấy mẫu 1 khung/giây); timecode hổng ở chuyển cảnh gắt; hai lần chạy cho hai kết quả lệch nhau.
- **TIÊU CHÍ CHẤM:** Rà 5 dòng ngẫu nhiên mỗi bảng đối chiếu trực tiếp với tập gốc (sai trường nào sửa dòng đó, sai quá 1 dòng thì chạy lại); số dòng mỗi bảng khớp tổng báo cáo cuối bài; khi nạp kho lần đầu chạy hai lần độc lập, chênh quá 1 dòng mỗi bảng thì chạy lần ba và rà thủ công.

---

## 2. GĐ2 — Dựng kịch bản mới (ChatGPT)

- **MỤC ĐÍCH:** Viết kịch bản tập mới từ bản đặc tả chức năng, không tiếp xúc tác phẩm gốc.
- **ĐẦU VÀO:** Bảng chức năng tình tiết; bảng trope trắng; hồ sơ thế giới mới đã đổi đủ năm trục.
- **PROMPT ĐẦY ĐỦ (tiếng Việt):**

```text
Viết tập mới từ bảng đặc tả bên dưới — chuyển thể chức năng, không sao chép. QUY TẮC SẢN XUẤT
AI: mỗi câu thoại tối đa 20 từ, không dùng câu chữ nguyên mẫu; kết bằng cú treo cắt ngay trước
khi câu hỏi được trả lời; mỗi cảnh tối đa hai nhân vật nói chính diện, người thứ ba chỉ
off-screen; KHÔNG tự sinh cảnh đông người; KHÔNG tự sinh hành động mạnh — viết thay bằng gợi ý
trước, phản ứng, hậu quả tĩnh; CHỈ khi bảng đặc tả có dòng nhãn 'ngoại lệ hành động' thì xử theo
mô-típ có kiểm soát của Chương 9 — chuỗi shot đơn, mỗi shot một động tác, một nhân vật rõ nét,
góc xa đến trung, insert che phần tiếp xúc; mỗi cảnh ghi dòng 'dàn cảnh an toàn AI': ai chính
diện, ai qua vai, ai ngoài khung. Xuất: [CẢNH — địa điểm, trong/ngoài, giờ] → shot ghi cỡ, góc →
thoại gắn mã shot; bảng kiểm cuối: móc câu, cú treo, số cảnh đông người (bằng 0), số cảnh hành
động mạnh không qua nhãn ngoại lệ (bằng 0), không trùng chi tiết đặc trưng.
```

- **ĐẦU RA MONG ĐỢI:** Kịch bản 2–4 cảnh, dài 1,5–3 phút, tổng 180–360 từ thoại, mỗi câu thoại tối đa 20 từ.
- **LỖI THƯỜNG GẶP:** Model hỏi ngược tên phim gốc (trả lời: chỉ có bảng đặc tả); câu thoại vượt 20 từ; tái sử dụng chi tiết nhận diện của tác phẩm gốc.
- **TIÊU CHÍ CHẤM:** Cả ba bẫy đếm bằng 0 (cảnh đông người, hành động mạnh không qua nhãn ngoại lệ, chi tiết đặc trưng trùng); mỗi dòng bảng chức năng có đúng một cảnh đáp ứng; mỗi câu thoại không quá 20 từ; cú treo nằm ở cảnh cuối và cắt trước khi câu hỏi được trả lời.

---

## 3. GĐ5 — Quyết định fallback khẩu hình (ChatGPT / Gemini)

- **MỤC ĐÍCH:** Đề xuất đúng một cấp fallback khi điểm lip-sync dưới ngưỡng 18/25 theo thang tám cấp (người quyết cuối là Đạo diễn AI).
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
