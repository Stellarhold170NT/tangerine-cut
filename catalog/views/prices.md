# Giá hiện hành — trạng thái mới nhất (dựng từ catalog/fixtures, không sửa tay)

| Cờ | Model | Nhóm | Nhà cung cấp | Giá | Quy đổi USD | Biến động | Quyền thương mại | Ngày thu | Tuổi | Nguồn |
|---|---|---|---|---|---|---|---|---|---|---|
| 🟢 | capcut-pro | suite | dreamina | 19.99 usd_month | 19.99 usd_month | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | dreamina-plan-basic | - | dreamina | 15 usd_month | 0.00952 usd_per_credit | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | dreamina-plan-standard | - | dreamina | 36 usd_month | 0.00927 usd_per_credit | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | eleven-multilingual-sts | - | elevenlabs | 0.15 usd_per_minute_sts | 0.15 usd_per_minute_sts | — | commercial-with-attribution | 20261210 | 1 ngày | catalog/fixtures/20261210/elevenlabs.yaml |
| 🟢 | eleven-v3-tts | - | elevenlabs | 0.3 usd_per_1000_chars | 0.3 usd_per_1000_chars | — | commercial-with-attribution | 20261210 | 1 ngày | catalog/fixtures/20261210/elevenlabs.yaml |
| 🟢 | gen-4-alpha | - | runway | 0.07 usd_per_credit | 0.07 usd_per_credit | — | commercial-with-terms | 20261210 | 1 ngày | catalog/fixtures/20261210/runway.yaml |
| 🟢 | gen-4-turbo | - | runway | 0.05 usd_per_credit | 0.05 usd_per_credit | — | commercial-with-terms | 20261210 | 1 ngày | catalog/fixtures/20261210/runway.yaml |
| 🟢 | hailuo-02 | - | minimax | 0.28 usd_per_video_6s | 0.28 usd_per_video_6s | — | commercial-with-terms | 20261210 | 1 ngày | catalog/fixtures/20261210/minimax.yaml |
| 🟢 | kling-2.1 | - | kuaishou | 0.004 usd_per_credit | 0.004 usd_per_credit | — | commercial-with-attribution | 20261205 | 6 ngày | catalog/fixtures/20261205/kuaishou.yaml |
| 🟢 | ray-3 | - | luma | 0.35 usd_per_second | 0.35 usd_per_second | — | commercial-with-terms | 20261210 | 1 ngày | catalog/fixtures/20261210/luma.yaml |
| 🟢 | seedance_2.0 | - | dreamina | 17 credits_per_sec | 0.158 usd_per_sec | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | seedance_2.0_fast | - | dreamina | 8 credits_per_sec | 0.074 usd_per_sec | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | seedance_2.0_mini | - | dreamina | 5 credits_per_sec | 0.046 usd_per_sec | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | seedance_2.5 | - | dreamina | 37 credits_per_sec | 0.343 usd_per_sec | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | seedance-2.0-mini-capcut | video | dreamina | 0.007 usd_per_sec | 0.007 usd_per_sec | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | seedream_5.0_pro | - | dreamina | 10 credits_per_image | 0.0927 usd_per_image | — | commercial | 20261210 | 1 ngày | catalog/fixtures/20261210/capcut-dreamina.yaml |
| 🟢 | veo-3.1 | video | google | 0.4 usd_per_second | 0.4 usd_per_second | — | commercial-with-terms | 20261210 | 1 ngày | catalog/fixtures/20261210/google.yaml |

## Ma trận tính credit và USD theo cấu hình (`pricing_rules`)

| Nhà cung cấp | Model | Chế độ | Độ phân giải | Chất lượng | Âm thanh | Cách tính | Credit/đơn vị | USD/đơn vị | Thời lượng (s) | Lô tối đa |
|---|---|---|---|---|---|---|---|---|---|---|
| dreamina | seedance_2.0 | i2v | 720p | standard | Có | per_second | 17 | 0.158 | 4-15 | 4 |
| dreamina | seedance_2.0_fast | i2v | 720p | fast | Có | per_second | 8 | 0.074 | 4-15 | 4 |
| dreamina | seedance_2.0_mini | i2v | 720p | mini | Có | per_second | 5 | 0.046 | 4-15 | 4 |
| dreamina | seedance_2.5 | i2v | 720p | standard | Có | per_second | 37 | 0.343 | 4-30 | 4 |
| dreamina | seedance-2.0-mini-capcut | i2v | 480p | mini | Không | per_second | 1 | 0.007 | 4-15 | 4 |
| dreamina | seedream_5.0_pro | t2i | 2K | pro | Không | per_image | 10 | 0.0927 | - | 4 |

Cờ tuổi giá: `🟢` ≤ 7 ngày · `🟡` 8–14 ngày (`stale_price`) · `🔴` > 14 ngày — chạy `tangerine price refresh` hoặc `tangerine price add` trước khi tư vấn.
