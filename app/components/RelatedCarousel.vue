<script setup lang="ts">
import { A11y, Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/pagination";
import type { Artwork } from "~/data/catalog";

defineProps<{ items: Artwork[] }>();

const breakpoints = {
  768: { slidesPerView: 3, slidesPerGroup: 1 },
  1100: { slidesPerView: 4, slidesPerGroup: 1 },
};
</script>

<template>
  <Swiper
    class="related-carousel square-dots"
    :modules="[A11y, Keyboard, Pagination]"
    :space-between="24"
    :slides-per-view="2"
    :slides-per-group="2"
    :breakpoints="breakpoints"
    :speed="300"
    :keyboard="{ enabled: true, pageUpDown: false }"
    :pagination="{ clickable: true, bulletElement: 'button' }"
    :a11y="{
      paginationBulletMessage: '前往第 {{index}} 組作品',
      containerMessage: '其餘作品輪播',
    }"
  >
    <SwiperSlide
      v-for="artwork in items"
      :key="artwork.id"
      class="related-slide"
    >
      <ArtTile :artwork="artwork" :cover="[327, 164]" />
    </SwiperSlide>
  </Swiper>
</template>

<style scoped>
/* 輪播啟動前先套用相同寬度，避免畫面跳動 */
.related-slide {
  width: calc((100% - 24px) / 2);
  margin-right: 24px;
}
.related-carousel :deep(.art-tile a:focus-visible) {
  outline-offset: -2px;
}
@media (max-width: 767px) {
  .related-carousel :deep(.art-label) {
    min-height: 0;
    padding-top: 16px;
  }
  .related-carousel :deep(h3) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
@media (min-width: 768px) {
  .related-slide {
    width: calc((100% - 48px) / 3);
  }
}
@media (min-width: 1100px) {
  .related-slide {
    width: calc((100% - 72px) / 4);
  }
}
</style>
