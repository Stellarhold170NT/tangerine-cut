# Mẫu Prompt: Sàng lọc QC (GĐ8), Đặt tên phim và Biến thể quảng cáo

Nguồn trích xuất: `book/manuscript/ch20-prompt-library.md` (§20.7, §20.8, §20.9).

---

## 1. GĐ8 — Sàng lọc QC tự động cho Cổng 1 (Gemini)

Model chỉ làm lượt sàng lọc ban đầu để xuất bảng defect nháp; người duyệt bắt buộc xác nhận mọi dòng `BLOCKER` và đóng lỗi.

- **MỤC ĐÍCH:** Sàng lọc trước bản xuất mã hóa cuối theo bốn nhóm lỗi A/B/C/D của Cổng 1, xuất defect nháp có timecode.
- **ĐẦU VÀO:** Bản xuất mã hóa cuối (không dùng timeline); shot list; danh mục nhóm lỗi A/B/C/D từ Chương 15.
- **PROMPT ĐẦY ĐỦ (tiếng Việt):**

```text
Xem bản dựng đính kèm, so với shot list. Tìm lỗi theo bốn nhóm: (A) nhân vật — mặt khớp anchor
không, tóc/trang phục đổi giữa hai shot, hướng nhìn đảo; (B) bối cảnh — khớp plate, trục 180,
hướng và cường độ sáng; (C) hình ảnh — tay đủ ngón, chữ lạ tự sinh, flicker, biến dạng; (D) âm
thanh — khẩu hình lệch, thanh điệu tiếng Việt sai, clipping, nhạc đè thoại. Mỗi lỗi một dòng gồm
mã nhóm, mốc mm:ss, mô tả cái thấy được, mức đề xuất BLOCKER/MAJOR/MINOR; không chắc ghi 'KHÔNG
RÕ'; KHÔNG chấm hook, nhịp hay cảm xúc — đó là việc của người. Đầu ra: bảng lỗi xếp theo mốc.
```

- **ĐẦU RA MONG ĐỢI:** Bảng defect nháp nạp vào `Defect` ở trạng thái `open`; con người rà lại để xác nhận hoặc xóa.
- **LỖI THƯỜNG GẶP:** Bịa mốc thời gian (cần kiểm từng mốc trước khi nạp); bỏ sót lỗi tay ở khung chuyển động nhanh.
- **TIÊU CHÍ CHẤM:** Chạy trên bản xuất mã hóa cuối; 100% dòng `BLOCKER` có người kiểm tra lại; không dòng lỗi nào do model tự đóng.

---

## 2. Đặt tên phim và mô tả trang phim (Ngoài pipeline)

- **MỤC ĐÍCH:** Sinh và tự kiểm 10 tên phim kèm mô tả trang phim, bảo đảm cách biệt an toàn với tác phẩm tham chiếu.
- **ĐẦU VÀO:** Bảng chức năng tình tiết; trope khóa; ràng buộc chính sách kênh phát (không nạp tên gốc khi chạy nhánh C).
- **PROMPT ĐẦY ĐỦ (tiếng Việt — yêu cầu xuất tên và mô tả bằng tiếng Anh):**

```text
Từ đặc tả chức năng bên dưới, đề xuất 10 tên phim, tên và mô tả viết bằng tiếng Anh, theo quy
ước thể loại: 6–12 từ, cược nêu ngay trong tên, một danh từ xung đột cụ thể, ngầm hứa một bước
đảo ngược. Mỗi tên kèm mô tả trang phim 25–35 từ: dòng một nêu hook và cược, dòng hai khêu cú
treo đầu mà không tiết lộ cú ngoặt giữa truyện. RULES: nếu có tên tham chiếu, không dùng lại từ
nào; không từ nhạy cảm; không tên thương hiệu, không người thật. Sau đó tự chấm từng ứng viên:
(1) hook tự hiểu; (2) hứa được trả lời trong ba tập; (3) an toàn chính sách; (4) cách biệt với
tên tham chiếu; (5) không spoiler cú ngoặt.
```

- **ĐẦU RA MONG ĐỢI:** Bảng 10 ứng viên kèm 5 cột tự chấm để chọn 2–3 phương án thử nội bộ.
- **LỖI THƯỜNG GẶP:** Sao chép cấu trúc câu của tên gốc; mô tả làm lộ cú ngoặt; từ khóa quá chung chung.
- **TIÊU CHÍ CHẤM:** Đọc tên trả lời được trong một câu phim hứa điều gì; lời hứa được giải quyết trong 3 tập đầu; đạt cả 5 cột tự chấm; đối chiếu với tên tham chiếu không trùng từ khóa đặc trưng, không trùng cấu trúc câu và không trùng cặp xung đột–cược.

---

## 3. Kịch bản 8 biến thể quảng cáo 15 giây (ChatGPT)

- **MỤC ĐÍCH:** Sinh 8 kịch bản biến thể quảng cáo dựng hoàn toàn từ các shot đã duyệt, mỗi biến thể chỉ đổi đúng một yếu tố trong 3 giây đầu.
- **ĐẦU VÀO:** Shot list các shot gắn nhãn `keep` của tập 1–3; dữ liệu *thumb-stop* của biến thể cũ (nếu có).
- **PROMPT ĐẦY ĐỦ (tiếng Việt):**

```text
Từ danh sách cảnh sẵn có bên dưới, viết 8 kịch bản quảng cáo 15 giây, dựng CHỈ từ các cảnh đã
có. Cấu trúc mỗi bản: 0–3 giây hook gồm một câu thoại HOẶC một khung hình HOẶC một dòng phụ đề —
giữa các bản chỉ khác nhau đúng MỘT yếu tố này; 3–10 giây leo thang; 10–15 giây treo bằng một câu
hỏi chưa trả lời. QUY TẮC: ghi rõ mỗi bản đổi yếu tố nào; hook phải hiểu được khi tắt tiếng; cấm
giật gân giả — không hứa điều phim không trả lời; mỗi bản kèm 'cảnh dùng' (mã shot), 'phụ đề mở
màn' tối đa 10 từ, từ ngữ an toàn chính sách quảng cáo.
```

- **ĐẦU RA MONG ĐỢI:** Bảng 8 biến thể ghi rõ cột yếu tố thay đổi, danh sách mã shot sử dụng và phụ đề mở màn.
- **LỖI THƯỜNG GẶP:** Các biến thể đổi quá nhiều yếu tố cùng lúc làm mất giá trị thử nghiệm A/B; hook giật gân giả; tự bịa cảnh chưa quay.
- **TIÊU CHÍ CHẤM:** Mỗi biến thể khác nhau đúng 1 yếu tố trong 3 giây đầu; chỉ đọc kết luận khi mỗi bản đạt tối thiểu 2.000 hiển thị; quyết định tăng hoặc tắt ngân sách theo *cost per first purchase* và ROAS ngày 7.
