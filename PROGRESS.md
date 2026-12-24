# Airline Atlas 查核進度

## 交接

- 接續航空館別可用 `node scripts/review.cjs next lounges`。單查長榮航空可用 `node scripts/review.cjs show lounges:BR`。
- 信用卡貴賓室按機場整理，例如 `node scripts/review.cjs show cards:TPE`。卡別條款、航空公司入場資格、聯盟規則分開查核。
- 項目數按查核單位計算，含原始名錄及機場公告。網站功能與資料檔對照見 [README.md](README.md)。
- 待發布的修改可比對[工作分支](https://github.com/phreyaharui/airline-intelligence/branches)與 main。已查核、已合併與已上線分開確認。

## 從上次繼續

`node scripts/review.cjs next 範圍代碼` 預設列出 5 筆。先處理已變動和待釐清項目，再查到期或缺整筆日期的項目。已查過的資料若另開一輪，可加 `--round YYYY-MM-DD` 並沿用同一起始日。核對證據後才登記結果。[操作方式及發布檢查](.github/MAINTENANCE.md)

## 查核表

有查核日的項目涵蓋歷次紀錄。最晚日期只代表該範圍最近的一筆。缺日期不代表從未查過。末兩欄只統計使用新工具登記的疑點與後續變動。來源網址沿用各筆資料，查單筆可用 `node scripts/review.cjs show 範圍代碼:ID`。

<!-- review:start -->
| 範圍 | 代碼 | 項目 | 有查核日 | 最晚查核日 | 待釐清 | 紀錄後有變動 |
| --- | --- | ---: | ---: | --- | ---: | ---: |
| 航空品牌與會籍 | `profiles` | 144 | 7 | 2026-12-19 | 0 | 0 |
| 票種與會員行李 | `baggage` | 141 | 0 | — | 0 | 0 |
| 航空貴賓室資格 | `access` | 141 | 40 | 2026-12-21 | 0 | 0 |
| 航空館別與機場公告 | `lounges` | 179 | 10 | 2026-12-21 | 0 | 0 |
| 聯盟貴賓室規則 | `alliances` | 3 | 0 | — | 0 | 0 |
| 信用卡入場方案 | `plans` | 17 | 0 | — | 0 | 0 |
| 信用卡貴賓室機場 | `cards` | 238 | 0 | — | 0 | 0 |
| 哩程累積方向 | `earning` | 168 | 57 | 2026-12-19 | 0 | 0 |
| 自家升等與換票 | `awards` | 87 | 4 | 2026-12-24 | 1 | 0 |
| 夥伴升等與換票 | `partners` | 54 | 0 | — | 2 | 0 |
<!-- review:end -->
