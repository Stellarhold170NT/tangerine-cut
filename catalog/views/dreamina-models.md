# Danh mục dịch vụ và bảng giá AI hiện hành trên Dreamina (`dreamina-canvas`)

Trích xuất danh mục model trực tiếp từ `dreamina-canvas model list` (v1.4.0, vùng `global`, ngày `2026-12-11`).
Mức tiêu tốn credit chính xác cho từng tổ hợp `(model × mode × resolution × quality × duration × count)` theo tài khoản vùng của bạn lấy trực tiếp không trừ tiền qua `dreamina-canvas workflow quote`.

## Bảng gói credit Dreamina (tham chiếu vùng US — kiểm tra ngày 2026-12-11)

| Gói | Giá/tháng (USD) | Credit/tháng | Tỷ giá hiệu dụng (USD/credit) | Ghi chú |
|---|---|---|---|---|
| Free | $0 | ~120 credit/ngày (reset 24h) | — | Có watermark; khóa model cao cấp (như Seedance 2.5) |
| Basic | ~$15 | 1.575 | ~$0,00952 | Bỏ watermark; mở khóa model trả phí |
| Standard | ~$36 | 3.885 | ~$0,00927 | Mức chuẩn cho sản xuất cá nhân / đội nhỏ |
| Advanced / Ultra | ~$79–$520 | 8.645–59.000 | ~$0,00881–$0,00914 | Hàng đợi ưu tiên, sản lượng lớn |

## Mức tiêu tốn credit tham chiếu theo model (tính theo gói Standard ~$0,00927/credit)

| Model | Cấu hình tham chiếu | Credit/lượt | Credit/đơn vị | Ước tính USD/lượt | Ước tính USD/đơn vị |
|---|---|---|---|---|---|
| `seedance_2.5` | 720p, 5 giây | ~185 credit | ~37 credit/giây | ~$1,71 | ~$0,343/giây |
| `seedance_2.0` | 720p, 5 giây | ~85 credit | ~17 credit/giây | ~$0,79 | ~$0,158/giây |
| `seedance_2.0_fast` | 720p, 5 giây | ~40 credit | ~8 credit/giây | ~$0,37 | ~$0,074/giây |
| `seedance_2.0_mini` | 720p, 5 giây | ~25 credit | ~5 credit/giây | ~$0,23 | ~$0,046/giây |
| `seedream_*` (ảnh) | 1K–2K / Pro | ~6–10+ credit | ~6–10+ credit/ảnh | ~$0,056–$0,093 | ~$0,056–$0,093/ảnh |

> Lưu ý: Nâng từ 720p lên 1080p/4K hoặc tăng thời lượng lên 10–15 giây sẽ nhân hệ số credit tương ứng (thường gấp 2–3 lần). Giá thực tế theo vùng VN/App Store có thể khác giá web US — cập nhật vào `catalog/snapshots/` bằng `tangerine price add` kèm `excerpt` khi chốt gói tài khoản.

## Video (24 model)

| Model ID | Tên hiển thị | Chế độ (Mode) | Độ phân giải | Chất lượng | Thời lượng | Số lượng/lô | VIP |
|---|---|---|---|---|---|---|---|
| dreamina_happywan | HappyWan | first_last_frame, m2v, t2v | 480P, 720P, 1080P | — | 4–45s | 1–4 | Theo gói |
| dreamina_happywan_prime | HappyWan Prime | first_last_frame, m2v, t2v | 480P, 720P, 1080P | — | 4–45s | 1–4 | Theo gói |
| gemini_omni_1.1_flash | Gemini Omni 1.1 Flash | t2v | 360P, 720p, 1080p, 4k | — | 4–10s | 1–4 | Theo gói |
| grok_imagine_1.5 | Grok Imagine Video 1.5 | first_last_frame, m2v, t2v | 720P, 1080P | — | 4/5/6/7/8/9/10/11/12/13/14/15s | 1–4 | Theo gói |
| grok_imagine_1.5_lite | Grok Imagine 1.5 Lite | first_last_frame, t2v | 720P, 1080P | — | 4/5/6/7/8/9/10/11/12/13/14/15s | 1–4 | Theo gói |
| happyhorse_1.1 | HappyHorse 1.1 | first_last_frame, m2v, t2v | 720P, 1080P | — | 4–15s | 1–4 | Theo gói |
| ltx_2.5_fast | LTX 2.5 Fast | first_last_frame, t2v | 720P, 1080P, 4K | — | 6/8/10s | 1–4 | Theo gói |
| ltx_2.5_pro | LTX 2.5 Pro | first_last_frame, t2v | 720P, 1080P | — | 6/8/10s | 1–4 | Theo gói |
| luma_ray_3.2 | Luma Ray 3.2 | first_last_frame, t2v | 720P, 1080P | — | 5s | 1–4 | Theo gói |
| pixverse_v5 | PixVerse 5 | first_last_frame, t2v | 360P, 720P, 1080P | — | 5/8s | 1–4 | Theo gói |
| pixverse_v5.5 | PixVerse 5.5 | first_last_frame, t2v | 360P, 720P, 1080P | — | 5/8/10s | 1–4 | Theo gói |
| pixverse_v5.6 | PixVerse 5.6 | first_last_frame, t2v | 360P, 720P, 1080P | — | 5/8/10s | 1–4 | Theo gói |
| seedance_2.0 | Dreamina Seedance 2.0 | first_last_frame, m2v, t2v | 480p, 720p, 1080p, 4K | — | 4–15s | 1–4 | Theo gói |
| seedance_2.0_fast | Dreamina Seedance 2.0 Fast | first_last_frame, m2v, t2v | 480p, 720p | — | 4–15s | 1–4 | Theo gói |
| seedance_2.0_mini | Dreamina Seedance 2.0 Mini | first_last_frame, m2v, t2v | 480p, 720p | — | 4–15s | 1–4 | Theo gói |
| seedance_2.5 | Dreamina Seedance 2.5 | first_last_frame, m2v, t2v | 480p, 720p, 1080p, 4k | — | 4–30s | 1–4 | Theo gói |
| seedance_2.5_draft | Dreamina Seedance 2.5 Draft | first_last_frame, m2v, t2v | 480p | — | 4–30s | 1–4 | Theo gói |
| seedance_2.5_flash | Dreamina Seedance 2.5 Flash | first_last_frame, m2v, t2v | 480p, 720p | — | 4–30s | 1–4 | Theo gói |
| seedance_pro_fast | Dreamina Seedance 1.0 Fast | first_last_frame, t2v | 720p, 1080p | — | 5–10s | 1–4 | Theo gói |
| veo_3.1 | Veo 3.1 | first_last_frame, m2v, t2v | 720p, 1080p, 4k | — | 8s | 1–4 | Theo gói |
| veo_3.1_fast | Veo 3.1 Fast | first_last_frame, m2v, t2v | 720p, 1080p, 4k | — | 8s | 1–4 | Theo gói |
| veo_3.1_lite | Veo 3.1 Lite | first_last_frame, t2v | 720p, 1080p | — | 8s | 1–4 | Theo gói |
| wan_3.0 | Wan 3.0 | first_last_frame, m2v, t2v | 720P, 1080P | — | 4–15s | 1–4 | Theo gói |
| wan_3.0_prime | Wan 3.0 Prime | first_last_frame, m2v, t2v | 720P, 1080P | — | 4/5/6/7/8/9/10/11/12/13/14/15s | 1–4 | Theo gói |

## Ảnh (14 model)

| Model ID | Tên hiển thị | Chế độ (Mode) | Độ phân giải | Chất lượng | Thời lượng | Số lượng/lô | VIP |
|---|---|---|---|---|---|---|---|
| dreamina_gpt_image_2_5_flare | GPT Image 2.5 Flare | i2i, t2i | 1K, 2K, 4K | low, medium, high, xhigh, max | — | 1–1 | Theo gói |
| dreamina_gpt_image_2_5_sunburst | GPT Image 2.5 Sunburst | i2i, t2i | 1K, 2K, 4K | low, medium, high, xhigh, max | — | 1–1 | Theo gói |
| dreamina_gpt_image_2_6_flare | GPT Image 2.6 Flare | i2i, t2i | 1K, 2K, 4K | low, medium, high, xhigh, max | — | 1–4 | Theo gói |
| dreamina_gpt_image_2_6_sunburst | GPT Image 2.6 Sunburst | i2i, t2i | 1K, 2K, 4K | low, medium, high, xhigh, max | — | 1–4 | Theo gói |
| gemini_3_image_pro | Nano Banana Pro | i2i, t2i | 1K, 2K, 4K | — | — | 1–4 | Theo gói |
| gpt_image_2 | GPT Image 2 | i2i, t2i | 1K, 2K, 4K | low, medium, high | — | 1–4 | Theo gói |
| jm_image_model_gg_bp_21 | Nano Banana 2.1 | i2i, t2i | 1K, 2K, 4K | — | — | 1–4 | Theo gói |
| jm_image_model_gg_bp_3 | Nano Banana 3 | i2i, t2i | 1K, 2K, 4K, 8K | — | — | 1–4 | Theo gói |
| seedream_4.5 | Seedream 4.5 | i2i, t2i | 2K, 4K | — | — | 1–8 | Theo gói |
| seedream_4.7 | Seedream 4.7 | i2i, t2i | 2K, 4K | — | — | 1–8 | Theo gói |
| seedream_5.0_flash | Seedream 5.0 Flash | i2i, t2i | 1.5K, 2K, 4K | — | — | 1–4 | Theo gói |
| seedream_5.0_lite | Seedream 5.0 Lite | i2i, t2i | 2K, 4K | — | — | 1–8 | Theo gói |
| seedream_5.0_pro | Seedream 5.0 Pro | i2i, t2i | 1.5K, 2K, 4K | — | — | 1–4 | Theo gói |
| seedream_5.5 | Seedream 5.5 | i2i, t2i | 1.5K, 2K, 3K | — | — | 1–8 | Theo gói |

## Âm thanh / TTS (7 model)

| Model ID | Tên hiển thị | Chế độ (Mode) | Độ phân giải | Chất lượng | Thời lượng | Số lượng/lô | VIP |
|---|---|---|---|---|---|---|---|
| elevenlabs_v3 | ElevenLabs v3 | tts | — | — | — | — | Theo gói |
| elevenlabs_v4 | ElevenLabs v4 | tts | — | — | — | — | Theo gói |
| legacy_tts | Seed TTS | tts | — | — | — | — | Theo gói |
| minimax_speech_2.8_hd | MiniMax Speech 2.8 HD | tts | — | — | — | — | Theo gói |
| minimax_speech_2.8_turbo | MiniMax Speech 2.8 Turbo | tts | — | — | — | — | Theo gói |
| seed_audio_v1 | Seed Audio 1.0 | tts | — | — | — | — | Theo gói |
| seedtts3 | Seed TTS 3.0 | tts | — | — | — | — | Theo gói |

