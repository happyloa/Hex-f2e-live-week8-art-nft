<script setup lang="ts">
import type Masonry from "masonry-layout";
import type { Artwork } from "~/data/catalog";
import type { PriceCurrency } from "~/data/filters";

const props = withDefaults(
  defineProps<{
    items: Artwork[];
    columns?: 3 | 4;
    /** 各裝置先顯示的件數 */
    limit?: { mobile: number; desktop: number };
    priceCurrency?: PriceCurrency;
  }>(),
  { columns: 4 },
);
const grid = ref<HTMLElement>();
let layout: Masonry | undefined;
let observer: ResizeObserver | undefined;
let mounted = false;
let frame = 0;

function relayout() {
  layout?.layout?.();
}

// 直接在 ResizeObserver 裡重新排列，Safari 會回報迴圈錯誤，所以延到下一個畫格。
function scheduleRelayout() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(relayout);
}

function watchSizes() {
  observer?.disconnect();
  if (!observer || !grid.value) return;
  observer.observe(grid.value);
  for (const item of grid.value.querySelectorAll(".gallery-item")) {
    observer.observe(item, { box: "border-box" });
  }
}

onMounted(async () => {
  mounted = true;
  const { default: MasonryLayout } = await import("masonry-layout");
  if (!grid.value || !mounted) return;
  grid.value.classList.add("is-masonry");
  layout = new MasonryLayout(grid.value, {
    itemSelector: ".gallery-item",
    columnWidth: ".gallery-size",
    gutter: ".gallery-gutter",
    percentPosition: true,
    horizontalOrder: true,
    transitionDuration: 0,
  });
  observer = new ResizeObserver(scheduleRelayout);
  watchSizes();
});

watch(
  () => props.items,
  async () => {
    await nextTick();
    layout?.reloadItems?.();
    watchSizes();
    relayout();
  },
);

// 展開或收合時在繪製前就排好，避免閃過一個重疊的畫格。
watch(() => props.limit, relayout, { flush: "post" });

onBeforeUnmount(() => {
  mounted = false;
  observer?.disconnect();
  cancelAnimationFrame(frame);
  layout?.destroy?.();
});
</script>

<template>
  <div ref="grid" class="art-gallery" :class="{ 'three-cols': columns === 3 }">
    <div class="gallery-size" aria-hidden="true" />
    <div class="gallery-gutter" aria-hidden="true" />
    <div
      v-for="(artwork, index) in items"
      :key="artwork.id"
      class="gallery-item"
      :class="{
        'max-md:hidden': limit && index >= limit.mobile,
        'md:hidden': limit && index >= limit.desktop,
      }"
    >
      <ArtTile :artwork="artwork" :price-currency="priceCurrency" />
    </div>
  </div>
</template>

<style scoped>
.art-gallery {
  --row-gap: 16px;
  --cols: 2;
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  align-items: start;
  gap: var(--row-gap) 24px;
}
.gallery-size,
.gallery-gutter {
  display: none;
}
.art-gallery.is-masonry {
  display: block;
  /* 抵銷最後一列作品的下邊距 */
  margin-bottom: calc(-1 * var(--row-gap));
}
.is-masonry .gallery-size,
.is-masonry .gallery-gutter {
  display: block;
  height: 0;
}
.is-masonry .gallery-size,
.is-masonry .gallery-item {
  width: calc((100% - (var(--cols) - 1) * 24px) / var(--cols));
}
.is-masonry .gallery-gutter {
  width: 24px;
}
.is-masonry .gallery-item {
  margin-bottom: var(--row-gap);
  /* 減少動態時全站有極短的轉場，會讓 Masonry 量到還沒生效的間距 */
  transition: none !important;
}
@media (min-width: 768px) {
  .art-gallery {
    --cols: 3;
    --row-gap: 48px;
  }
}
@media (min-width: 1100px) {
  .art-gallery:not(.three-cols) {
    --cols: 4;
  }
}
</style>
