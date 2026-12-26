# ART NFT 藝術家交易平台

六角學院切版直播班第八週作業。依 Adobe XD 設計稿製作 NFT 藝術品交易網站，包含桌機、平板和手機版，可以找作品、逛藝術家與系列，並試著連結錢包和出價。

[線上展示](https://hex-f2e-live-week8-art-nft.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/bcf8f7eb-689c-4850-b531-a78259c0cdd8-e9ab/grid/) · [課程素材](https://github.com/hexschool/2022-web-layout-training/tree/main/week8-202207) · [UI Kit](https://hex-f2e-live-week8-art-nft.piafyoyo06.workers.dev/ui-kit)

## 功能特色

- 用作品名稱或藝術家名稱搜尋，結果會一併列出符合的藝術家與系列。
- 依網路、狀態和價格篩選系列作品，鳥類系列還能選品種、數量、花草與顏色。條件和排序會寫入網址，重新整理或分享連結都會保留。
- 連結、更換或中斷示範錢包。錢包視窗有自己的網址，可以用瀏覽器的上一頁關閉。
- 連結錢包後可對拍賣中的作品出價，重新整理後仍看得到自己的出價。
- 市值排行在桌機是完整表格，手機可以逐筆展開漲跌幅、地板價等資訊。
- 首頁的熱門藝術家和作品頁的其餘作品是輪播，可用滑鼠拖曳、觸控滑動、方向鍵和分頁點操作。

## 使用技術

| 項目 | 使用 |
| --- | --- |
| 框架 | Nuxt 4、Vue 3，建置時產生靜態頁面 |
| 樣式 | Tailwind CSS 4 |
| 語言 | TypeScript 6 |
| 輪播 | Swiper 14 |
| 作品牆排列 | Masonry 4 |
| 字型 | Fontsource 5 提供的 Noto Sans TC、Squada One 和 Paytone One |
| 部署 | Cloudflare Workers，使用 Wrangler 4 |

## 頁面與流程

| 路由 | 內容 |
| --- | --- |
| `/` | 首頁：推薦系列、排行榜、熱門藝術家與最新藝術品 |
| `/explore` | 探索作品 |
| `/explore?q=鳥` | 搜尋結果，也包含沒有符合作品的畫面（設計稿外補做） |
| `/ranking` | 市值排行 |
| `/artist` | 藝術家列表（設計稿外補做） |
| `/artist/michael` | 藝術家介紹與系列作品。設計稿只有 Michael，其他藝術家為設計稿外補做 |
| `/artist/michael?tab=collection` | 藝術家的收藏品。沒有收藏品的畫面為設計稿外補做 |
| `/collection/birds` | 系列作品、篩選與排序。設計稿只有「我家外面的鳥」，其他系列和沒有符合作品的畫面為設計稿外補做 |
| `/artwork/two-birds` | 作品介紹、出價紀錄與交易歷史。設計稿只有「兩情相悅」，其他作品和出價視窗為設計稿外補做 |
| `/ui-kit` | 色票、字型、圖示、共用元件與設計資源（設計稿外補做） |
| 上列網址加上 `?wallet=1` | 連結錢包視窗。已連結時的「管理錢包」為設計稿外補做 |
| 其他網址 | 404 與錯誤頁（設計稿外補做） |

## 本機開發

需要 Node.js 24（24.15 以上）或 26 以上，建議使用 `.node-version` 指定的版本。

```sh
npm ci
npm run dev
```

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run check` | 檢查型別與 Vue 元件 |
| `npm run build` | 產生靜態網站到 `.output/public` |
| `npm run verify` | 依序執行檢查與建置 |
| `npm run preview` | 用 Wrangler 預覽建置結果，需先執行 `npm run build` |
| `npm run deploy` | 建置並部署到 Cloudflare Workers，需要部署權限 |

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| `app/pages/` | 各頁面 |
| `app/error.vue` | 404 與錯誤頁 |
| `app/layouts/` | 共用版面 |
| `app/components/` | 頁首、頁尾、視窗、輪播、作品牆等元件 |
| `app/composables/` | 錢包、示範出價與斷點 |
| `app/data/catalog.ts` | 藝術家、系列、作品與排行資料 |
| `app/data/filters.ts` | 篩選條件與幣別換算 |
| `app/assets/css/main.css` | 設計變數與共用樣式 |
| `public/images/` | 圖片與圖示 |
| `public/_redirects` | 舊網址轉址 |

## 設計與實作說明

- 色彩、字型、字級與行高集中在 `app/assets/css/main.css` 的 `@theme`。圖示集中在 `public/images/icons.svg`，圖形取自設計稿使用的 Font Awesome。
- 作品牆的縮圖高度記錄在 `app/data/catalog.ts` 的 `cover`。
- 「我家外面的鳥」桌機先顯示六件作品，手機先顯示八件，其餘可展開查看。篩選和排序涵蓋全部作品。
- 桌機勾選篩選條件後立即套用，手機版在篩選視窗按「確認」才套用。舊版連結的篩選參數仍可使用。
- 設計稿的桌機視窗沒有關閉鈕，可按 Esc 或點擊背景關閉。關閉鈕保留給鍵盤和螢幕閱讀器，用鍵盤移到時才會出現。
- 視窗關閉後，焦點會回到原本的按鈕。Firefox 和 Safari 的視窗沒有關閉動畫，會直接消失。
- 動畫會依系統的「減少動態效果」設定停用。
- 作品、市值、交易歷史和錢包都是示範資料，不會連到真的錢包，也不會扣款。連結的錢包只保留到關閉分頁，出價保存在使用者的瀏覽器內。
- BNB 價格採固定示範比例 1 ETH = 4 BNB。
- TypeScript 停在 6。型別檢查使用的 `vue-tsc` 還不能搭配 TypeScript 7 執行。
- Fontsource 停在 5。第 6 版尚未對照設計稿確認字寬與換行。

## 部署

推送到 `main` 時，Cloudflare Workers Builds 會執行 `npm run verify`，通過後自動部署。GitHub Actions 會對推送到 `main` 的提交和以 `main` 為目標的 Pull Request 執行同一個指令。
