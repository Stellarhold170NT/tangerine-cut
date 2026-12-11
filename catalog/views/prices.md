# Giá hiện hành — trạng thái mới nhất (dựng từ test/fixtures/catalog, không sửa tay)

| Cờ | Model | Nhóm | Nhà cung cấp | Giá | Quy đổi USD | Biến động | Quyền thương mại | Ngày thu | Tuổi | Nguồn |
|---|---|---|---|---|---|---|---|---|---|---|
| 🟢 | capcut-pro | suite | dreamina | 19.99 usd_month | 19.99 usd_month | — | commercial | 20261210 | 1 ngày | test/fixtures/catalog/20261210/capcut-dreamina.yaml |
| 🟢 | eleven-multilingual-sts | - | elevenlabs | 0.15 usd_per_minute_sts | 0.15 usd_per_minute_sts | — | commercial-with-attribution | 20261210 | 1 ngày | test/fixtures/catalog/20261210/elevenlabs.yaml |
| 🟢 | eleven-v3-tts | - | elevenlabs | 0.3 usd_per_1000_chars | 0.3 usd_per_1000_chars | — | commercial-with-attribution | 20261210 | 1 ngày | test/fixtures/catalog/20261210/elevenlabs.yaml |
| 🟢 | gen-4-alpha | - | runway | 0.07 usd_per_credit | 0.07 usd_per_credit | — | commercial-with-terms | 20261210 | 1 ngày | test/fixtures/catalog/20261210/runway.yaml |
| 🟢 | gen-4-turbo | - | runway | 0.05 usd_per_credit | 0.05 usd_per_credit | — | commercial-with-terms | 20261210 | 1 ngày | test/fixtures/catalog/20261210/runway.yaml |
| 🟢 | hailuo-02 | - | minimax | 0.28 usd_per_video_6s | 0.28 usd_per_video_6s | — | commercial-with-terms | 20261210 | 1 ngày | test/fixtures/catalog/20261210/minimax.yaml |
| 🟢 | kling-2.1 | - | kuaishou | 0.004 usd_per_credit | 0.004 usd_per_credit | — | commercial-with-attribution | 20261205 | 6 ngày | test/fixtures/catalog/20261205/kuaishou.yaml |
| 🟢 | ray-3 | - | luma | 0.35 usd_per_second | 0.35 usd_per_second | — | commercial-with-terms | 20261210 | 1 ngày | test/fixtures/catalog/20261210/luma.yaml |
| 🟢 | seedance_2.5 | - | dreamina | 39 tokens_per_sec | 39 tokens_per_sec | — | commercial | 20261210 | 1 ngày | test/fixtures/catalog/20261210/capcut-dreamina.yaml |
| 🟢 | seedance-2.0-mini-capcut | video | dreamina | 0.007 usd_per_sec | 0.007 usd_per_sec | — | commercial | 20261210 | 1 ngày | test/fixtures/catalog/20261210/capcut-dreamina.yaml |
| 🟢 | veo-3.1 | video | google | 0.4 usd_per_second | 0.4 usd_per_second | — | commercial-with-terms | 20261210 | 1 ngày | test/fixtures/catalog/20261210/google.yaml |

## Ma trận tính token/credit và USD theo cấu hình (`pricing_rules`)

| Nhà cung cấp | Model | Chế độ | Độ phân giải | Chất lượng | Âm thanh | Cách tính | Token/Credit mỗi đơn vị | USD/đơn vị | Thời lượng (s) | Lô tối đa |
|---|---|---|---|---|---|---|---|---|---|---|
| dreamina | seedance_2.5 | omni_reference | 480P | standard | Có | per_second | 39 token | - | 4-30 | 4 |
| dreamina | seedance-2.0-mini-capcut | i2v | 480p | mini | Không | per_second | - | 0.007 | 4-15 | 4 |

Cờ tuổi giá: `🟢` ≤ 7 ngày · `🟡` 8–14 ngày (`stale_price`) · `🔴` > 14 ngày — chạy `tangerine price refresh` hoặc `tangerine price add` trước khi tư vấn.
