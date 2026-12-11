---
id: playbook-04
schema: document
watches:
  paths:
    - "book/manuscript/ch12-giong-khau-hinh.md"
    - "book/manuscript/ch13-sinh-shot.md"
    - "catalog/models.yaml"
  review_after: 90d
---

# PB-04 — Sinh lại shot hỏng

## Dấu hiệu nhận biết

Take mới sinh trong GĐ6 bị đánh dấu `reject` hoặc `maybe` vì không qua một trong **năm tiêu chí chấp nhận take** (Chương 13 §13.3): (1) khớp dòng shot list về cỡ cảnh, góc, chuyển động, hướng nhìn và thời lượng; (2) qua 5 loại nhất quán; (3) không artifact, tay thừa hay chữ lạ; (4) khớp plate về hướng sáng, tông màu và đạo cụ; (5) đúng beat cảm xúc của animatic — trong khi tổng số take của shot vẫn còn dưới trần (6 take mặc định, hoặc 10 take cho cảnh chủ lực đã có `DecisionLog`).

## Bảng chẩn đoán nhanh (Bảng 13.1)

Không bấm sinh lại ngay với cùng đầu vào. Trước khi tiêu thêm credit, rà lỗi theo **bốn tầng từ rẻ đến đắt**: Ảnh mốc (tính bằng cent) → Prompt (tính bằng phút) → Model và tham số (tính bằng credit) → Cấu trúc cảnh (quay về GĐ2).

| Triệu chứng trên clip | Tầng nghi ngờ đầu tiên | Hành động đầu tiên |
|---|---|---|
| Gương mặt đổi giữa các shot của cùng cảnh | Prompt: mô tả không nguyên văn, thiếu tham chiếu | Soi phiên bản prompt; nạp element hoặc ảnh tham chiếu đúng nhân vật |
| Gương mặt trôi dần ngay trong một clip | Model: clip dài, chuyển động nhiều | Rút ngắn, chia shot; sinh lại khung đầu từ thư viện biểu cảm |
| Bàn tay sai ở giữa clip | Model | Đổi insert che tay, hoặc sinh khung đầu đã có tay đúng |
| Hành động sai, dư động tác | Prompt | Rút còn một động tác; bỏ từ nối "rồi, sau đó" |
| Camera bay lơ lửng, lắc ngoài chủ đích | Prompt | Viết "máy tĩnh"; hoặc chuyển sang camera control |
| Tông màu, hướng sáng lệch plate | Ảnh mốc | So khung đầu với plate; sửa ở tầng ảnh |
| Vật lý sai (nước chảy ngược, đổ ngược) | Model | Đổi model mạnh chuyển động; tách beat nhỏ hơn |
| Không sinh nổi sau ba vòng | Cấu trúc cảnh | Quay về GĐ2 viết lại cảnh ([PB-02](pb-02-viet-lai-canh.md)) |

## Quy trình xử lý

1. **Đối chiếu sổ cái trước khi sinh:** Kiểm tra số lượng `GenerationRun` hiện có của shot để chắc chắn chưa chạm trần take, đồng thời chạy `tangerine cost guard <model> <qty>` để xác nhận ngân sách GĐ6 còn khả dụng và giá model chưa quá hạn 7 ngày.
2. **Kiểm tra tầng ảnh mốc trước khi sinh video:** Đặt khung đầu cạnh bộ ảnh chuẩn (*anchor*) và *location plate*. Nếu lỗi đã tồn tại sẵn ở khung đầu, dừng sinh video và sửa ở tầng ảnh (GĐ3) trước.
3. **Cô lập đúng một biến số (Chương 11 & 13):** Giữ nguyên seed và các thiết lập khác, chỉ đổi một biến số mỗi lần thử (hoặc sửa prompt thành `PromptVersion` mới, hoặc thay seed/camera control).
4. **Sinh theo chu trình tiết kiệm 5–10–1:** Thử nghiệm nhiều biến thể ở độ phân giải thấp hoặc bản Fast (contact sheet 4–6 take) để chọn hướng mạnh nhất; chỉ chạy cấu hình đắt (1080p) cho bản chốt cuối cùng. Mọi take `maybe` phải được quyết dứt điểm trong vòng duyệt của cảnh hiện tại.

## Phương án dự phòng

### Thang bậc vá hình ảnh trước khi sinh mới (Chương 13 §13.4)
Chỉ áp dụng khi beat cảm xúc đã đạt (vá chỉ sửa hình thức, không cứu được diễn xuất sai):
1. **Face-swap cục bộ** (FaceFusion / PuLID) dùng ảnh anchor cho các khung hình trôi nhẹ.
2. **Restyle / thay nhân vật** (Wan2.2 Animate theo đoạn 77 khung) giữ nguyên diễn xuất.
3. **Sửa chi tiết trên footage** (Runway Aleph) khi cần đổi góc sáng hoặc vật thể nhỏ.
4. **Chuyển diễn xuất người thật** (Act-Two) khi model không tự diễn được biểu cảm yêu cầu.

### Thang 8 cấp fallback khi lỗi khẩu hình lip-sync (Chương 12 §12.5)
Áp dụng khi shot cận thoại chấm dưới ngưỡng 18/25 theo rubric 5 tiêu chí (đi từ trên xuống, dừng ở cấp đầu tiên đạt ngưỡng; lưu ý nếu lỗi do thanh điệu hoặc đọc sai thì phải quay lại GĐ5 sửa TTS trước):
1. Đổi sang take khác trong contact sheet (chi phí 0).
2. Đổi cỡ cảnh từ cận mặt sang trung cảnh hoặc góc nghiêng (nếu không phải cận cao trào).
3. Chuyển thành thoại *off-screen* (cập nhật animatic trước).
4. Gắn thoại vào *reaction shot* của người nghe.
5. Chuyển thành *voice-over* nội tâm (cần Đạo diễn AI duyệt).
6. Che miệng bằng đạo cụ ở tầng ảnh (cốc, ly, góc nghiêng) hoặc thử công cụ hỗ trợ vật chắn miệng.
7. Quay về GĐ2 rút ngắn câu thoại, bỏ cụm âm cuối khó rồi chạy lại GĐ5.
8. Sinh lại shot (cấp cuối cùng, tuân thủ trần take).

- Nếu đã chạm trần take (6 take mặc định hoặc 10 take cảnh chủ lực) mà vẫn hỏng, dừng sinh và chuyển sang [PB-02](pb-02-viet-lai-canh.md).
- Nếu nhiều shot cùng hỏng một kiểu vật lý trên cùng một model, chuyển sang đánh giá đổi model ([PB-05](pb-05-doi-model.md)).

## Thẩm quyền và leo thang

- Kỹ sư prompt và asset tự quyết định các lượt sinh trong phạm vi 6 take mặc định và trong hạn mức ngân sách GĐ6; Đạo diễn AI chấm tiêu chí beat cảm xúc và duyệt chuyển sang *voice-over* nội tâm.
- Mở rộng lên tối đa 10 take cho cảnh chủ lực bắt buộc có `DecisionLog` ký trước take thứ 7.

## Bản ghi sổ cái bắt buộc

- `PromptVersion`: bản ghi prompt mới nếu có chỉnh sửa câu lệnh.
- `GenerationRun`: mọi lượt sinh (kể cả `reject` và `maybe`) kèm model, seed, tham số, chi phí, `media://`, `sha256` và lý do.
- `Defect`: ghi nhận mỗi lần leo cấp fallback lip-sync hoặc lỗi model lặp lại.
- `Shot`: cập nhật `generation_runs[]` và trạng thái mới nhất.
