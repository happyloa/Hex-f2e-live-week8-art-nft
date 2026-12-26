<script setup lang="ts">
import { iconSizes } from "~/components/AppIcon.vue";
import { getArtwork } from "~/data/catalog";
import { priceRangeError, readFilters } from "~/data/filters";

useHead({
  title: "UI Kit",
  meta: [
    {
      name: "description",
      content: "ART NFT 使用的色票、字型、圖示、共用元件與設計資源。",
    },
  ],
});

const { openWallet } = useWallet();
const artwork = getArtwork("two-birds")!;
const filters = ref(readFilters({ min: "5", max: "1" }));

const colors = [
  {
    name: "paper",
    value: "#F0F0F0",
    use: "頁面底色、表頭與表格細線",
    swatch: "bg-paper",
  },
  {
    name: "accent",
    value: "#E6553B",
    use: "主要按鈕、滑過狀態、選取文字與跌幅",
    swatch: "bg-accent",
  },
  {
    name: "ink",
    value: "#000000",
    use: "文字、邊框與焦點框",
    swatch: "bg-ink",
  },
  {
    name: "muted",
    value: "#808080",
    use: "次要文字、欄位提示與篩選分隔線",
    swatch: "bg-muted",
  },
  { name: "up", value: "#53C139", use: "市值排行的漲幅", swatch: "bg-up" },
  {
    name: "error",
    value: "#B63925",
    use: "欄位錯誤訊息",
    swatch: "bg-error",
  },
];

const fonts = [
  {
    family: "Squada One",
    use: "英文標題、按鈕、藝術家名稱與價格",
    styles: [
      {
        sample: "Ranking",
        use: "區塊標題",
        size: "桌機 48 / 50，手機 32 / 34",
        classes: "font-display text-3xl/8.5 md:text-5xl/12.5",
      },
      {
        sample: "1.2 k",
        use: "系列統計",
        size: "桌機 24 / 25，手機 20 / 21",
        classes: "font-display text-xl/[21px] md:text-2xl/[25px]",
      },
      {
        sample: "Antony Wu",
        use: "藝術家與價格",
        size: "16 / 17",
        classes: "font-display text-base/4.25",
      },
    ],
  },
  {
    family: "Paytone One",
    use: "排行榜名次，首頁前三名在桌機放大為 32 px",
    styles: [
      {
        sample: "1 2 3",
        use: "名次",
        size: "24 / 24",
        classes: "font-number text-2xl/6",
      },
    ],
  },
  {
    family: "Noto Sans TC",
    use: "中文標題與內文",
    styles: [
      {
        sample: "市價排行榜",
        use: "頁面標題",
        size: "桌機 48 / 70，手機 32 / 46",
        classes: "text-3xl font-bold md:text-5xl",
      },
      {
        sample: "我家外面的鳥",
        use: "系列名稱",
        size: "24 / 35",
        classes: "text-2xl font-bold",
      },
      {
        sample: "推薦系列",
        use: "區塊中文標題",
        size: "20 / 29",
        classes: "text-xl font-bold",
      },
      {
        sample: "設置你的錢包",
        use: "步驟標題",
        size: "18 / 26",
        classes: "text-lg font-bold",
      },
      {
        sample: "瀏覽藝術家的系列作品",
        use: "內文",
        size: "16 / 24",
        classes: "text-base",
      },
      {
        sample: "最高出價",
        use: "輔助文字",
        size: "14 / 20",
        classes: "text-sm",
      },
    ],
  },
];

const resources = [
  {
    use: "圖示",
    name: "Font Awesome",
    href: "https://fontawesome.com/icons",
  },
  {
    use: "英文字型",
    name: "Squada One",
    href: "https://fonts.google.com/specimen/Squada+One",
  },
  {
    use: "數字字型",
    name: "Paytone One",
    href: "https://fonts.google.com/specimen/Paytone+One",
  },
  {
    use: "中文字型",
    name: "Noto Sans Traditional Chinese",
    href: "https://fonts.google.com/noto/specimen/Noto+Sans+TC",
  },
  { use: "輪播", name: "Swiper", href: "https://www.swiper.com.cn/" },
  {
    use: "作品牆排列",
    name: "Masonry",
    href: "https://github.com/desandro/masonry",
  },
  {
    use: "圖片",
    name: "六角學院課程素材",
    href: "https://github.com/hexschool/2022-web-layout-training/tree/main/week8-202207",
  },
];
</script>

<template>
  <div class="site-shell page-space">
    <header>
      <h1 class="font-display text-3xl/8.5 md:text-5xl/12.5">UI Kit</h1>
      <p class="mt-4">ART NFT 使用的色票、字型、圖示、共用元件與設計資源。</p>
    </header>

    <section class="site-section" aria-labelledby="colors">
      <h2 id="colors" class="kit-title">色票</h2>
      <ul class="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-6">
        <li v-for="color in colors" :key="color.name" class="panel">
          <div class="h-20 border-b" :class="color.swatch" />
          <div class="p-4">
            <h3 class="font-display text-xl/[21px]">{{ color.name }}</h3>
            <p class="mt-1">{{ color.value }}</p>
            <p class="mt-3 text-sm">{{ color.use }}</p>
          </div>
        </li>
      </ul>
      <p class="mt-4">卡片、面板與欄位的底色是白色 #FFFFFF。</p>
    </section>

    <section class="site-section" aria-labelledby="typography">
      <h2 id="typography" class="kit-title">字型</h2>
      <p class="mb-4">尺寸依序是字級與行高，單位為 px。</p>
      <div class="grid gap-4 md:gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div
          v-for="font in fonts"
          :key="font.family"
          class="panel px-4 pt-4 md:px-6 md:pt-6 lg:last:row-span-2 lg:last:col-start-2 lg:last:row-start-1"
        >
          <h3 class="text-lg font-bold">{{ font.family }}</h3>
          <p class="mb-4">{{ font.use }}</p>
          <ul>
            <li
              v-for="style in font.styles"
              :key="style.use"
              class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink py-4"
            >
              <span :class="style.classes">{{ style.sample }}</span>
              <span class="text-sm">{{ style.use }}　{{ style.size }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="site-section" aria-labelledby="icons">
      <h2 id="icons" class="kit-title">標誌與圖示</h2>
      <div class="grid gap-4 md:gap-6 lg:grid-cols-[306px_minmax(0,1fr)]">
        <div class="panel grid content-center justify-items-center gap-4 p-6">
          <img
            src="/images/logo.svg"
            width="190"
            height="40"
            alt="ART NFT 標誌"
          />
          <p class="text-sm">寬度：桌機 190 px，手機 85 px</p>
        </div>
        <ul class="panel icon-list">
          <li v-for="(_, name) in iconSizes" :key="name">
            <span class="grid h-10 place-items-center">
              <AppIcon :name="name" />
            </span>
            <span class="text-sm">{{ name }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="site-section" aria-labelledby="components">
      <h2 id="components" class="kit-title">元件</h2>
      <div
        class="grid items-start gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-[306px_minmax(0,1fr)_306px]"
      >
        <div>
          <h3 class="mb-4 text-lg font-bold">作品卡片</h3>
          <ArtTile :artwork="artwork" />
        </div>
        <div class="grid gap-10">
          <div>
            <h3 class="mb-4 text-lg font-bold">按鈕</h3>
            <ul class="grid gap-4">
              <li class="button-row">
                <NuxtLink
                  to="/explore"
                  class="more"
                  aria-label="MORE，探索全部作品"
                  >MORE</NuxtLink
                >
                <span class="text-sm">一般</span>
              </li>
              <li class="button-row">
                <span class="more more-active">MORE</span>
                <span class="text-sm">一般，滑過或聚焦</span>
              </li>
              <li class="button-row">
                <NuxtLink
                  to="/ranking"
                  class="more more-quiet"
                  aria-label="MORE，查看市價排行榜"
                  >MORE</NuxtLink
                >
                <span class="text-sm">無底色，用在區塊標題旁</span>
              </li>
              <li class="button-row">
                <button class="action w-33" type="button" @click="openWallet">
                  連結錢包
                </button>
                <span class="text-sm">主要操作</span>
              </li>
              <li class="button-row">
                <button class="action w-33" type="button" disabled>
                  連結錢包
                </button>
                <span class="text-sm">主要操作，停用</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="mb-4 text-lg font-bold">輸入欄位</h3>
            <label class="grid gap-2">
              出價金額（ETH）
              <input
                class="choice w-full min-w-0 px-3"
                type="number"
                min="0.001"
                step="0.001"
              />
            </label>
          </div>
        </div>
        <div>
          <h3 class="mb-4 text-lg font-bold">篩選條件與錯誤訊息</h3>
          <div class="panel">
            <CollectionFilters
              v-model="filters"
              :show-traits="false"
              :error="priceRangeError(filters)"
            />
          </div>
          <p class="mt-4 text-sm">
            調整成正確的價格範圍後，錯誤訊息會消失。這裡的條件不會套用到作品。
          </p>
        </div>
      </div>
    </section>

    <section class="site-section" aria-labelledby="resources">
      <h2 id="resources" class="kit-title">設計資源</h2>
      <dl class="panel px-4 md:px-6">
        <div
          v-for="resource in resources"
          :key="resource.name"
          class="flex gap-4 border-ink py-4 not-last:border-b"
        >
          <dt class="w-24 shrink-0">{{ resource.use }}</dt>
          <dd>
            <a
              :href="resource.href"
              class="underline underline-offset-4 hover:text-accent"
              >{{ resource.name }}</a
            >
          </dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.kit-title {
  margin-bottom: 24px;
  border-bottom: 1px solid;
  padding-bottom: 16px;
  font-size: 1.5rem;
  line-height: 35px;
  font-weight: 700;
}
.icon-list {
  display: grid;
  gap: 24px 8px;
  padding: 24px 16px;
  grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
  text-align: center;
}
.button-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
}
</style>
