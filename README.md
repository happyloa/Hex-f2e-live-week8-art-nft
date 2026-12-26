# ART NFT 藝術家交易平台

六角學院切版直播班第八週作業。使用 Nuxt 4、Vue 3、TypeScript 和 Tailwind CSS 4 製作藝術品交易平台，部署於 Cloudflare Workers。

[線上展示](https://hex-f2e-live-week8-art-nft.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/bcf8f7eb-689c-4850-b531-a78259c0cdd8-e9ab/grid/) · [課程素材](https://github.com/hexschool/2022-web-layout-training/tree/main/week8-202207)

## 本機開發

建議使用 `.node-version` 指定的 Node.js。專案支援 Node.js 24.15.0 起的 24.x，以及 Node.js 26 以上。

```sh
npm ci
npm run dev
```

`npm run verify` 執行型別檢查與靜態建置，完成後可用 `npm run preview` 預覽。

## 頁面與流程

包含首頁、藝術家列表與作品／收藏、系列篩選與排序、作品詳情、市值排行、探索搜尋及 404。支援桌機、平板和手機，動效會配合系統的減少動態效果設定。

「我家外面的鳥」桌機先顯示六件作品，手機顯示八件。篩選和排序涵蓋全部作品，也可展開查看其餘結果。

首頁的熱門藝術家和作品頁的其餘作品使用 Swiper 輪播，可用滑鼠拖曳、觸控滑動、方向鍵和分頁點操作。作品列表使用 Masonry 排列。手機選單、篩選條件、錢包與出價視窗都有動畫，可用 Esc 或點擊背景關閉，關閉後焦點會回到原本的按鈕。Firefox 和 Safari 的視窗沒有關閉動畫，會直接消失。

桌機的篩選條件勾選後立即套用，手機版在篩選視窗按「確認」才套用。條件會寫入網址，重新整理或分享連結都會保留，舊版連結的篩選參數仍可使用。改過的網址在 `public/_redirects` 轉址。

圖示集中在 `public/images/icons.svg`，圖形取自設計稿使用的 Font Awesome。每件作品的縮圖高度記錄在 `app/data/catalog.ts` 的 `cover`。

市值、出價和錢包連結使用作業示範資料。示範出價保存在使用者的瀏覽器內。系列篩選支援 ETH 和 BNB，BNB 顯示值採固定示範比例 1 ETH = 4 BNB。

## 部署

GitHub Actions 會驗證推送到 `main` 的提交，以及以 `main` 為目標的 Pull Request。推送到 `main` 時，Cloudflare Workers Builds 會執行 `npm run verify`，通過後自動部署。
