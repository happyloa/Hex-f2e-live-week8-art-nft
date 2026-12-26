<script setup lang="ts">
import { A11y, Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/pagination";
import { artistPath, getArtist } from "~/data/catalog";

const slides = ["michael", "antony-wu", "kemus-wu", "joanne"].map((id) =>
  getArtist(id)!,
);
// 桌機版的作用中投影片會放大，間距要先預留兩側展開的寬度。
const breakpoints = {
  768: { spaceBetween: "30.5%" },
  1280: { spaceBetween: "14.58%" },
};
</script>

<template>
  <Swiper
    class="artist-carousel square-dots"
    :modules="[A11y, Keyboard, Pagination]"
    :space-between="24"
    :breakpoints="breakpoints"
    :initial-slide="1"
    rewind
    :speed="300"
    slides-per-view="auto"
    centered-slides
    slide-to-clicked-slide
    :keyboard="{ enabled: true, pageUpDown: false }"
    :pagination="{ clickable: true, bulletElement: 'button' }"
    :a11y="{
      paginationBulletMessage: '前往藝術家 {{index}}',
      containerMessage: '熱門藝術家輪播',
    }"
  >
    <SwiperSlide v-for="artist in slides" :key="artist.id" class="artist-slide">
      <article class="artist-card">
        <ArtPicture
          :name="artist.image"
          class="artist-photo"
          sizes="(min-width: 1280px) 636px, (min-width: 768px) 75vw, calc(100vw - 24px)"
        />
        <h3 class="artist-name">{{ artist.name }}</h3>
        <div class="artist-bio">
          <p class="line-clamp-2">{{ artist.bio }}</p>
        </div>
        <NuxtLink
          :to="artistPath(artist.id)"
          class="more artist-more"
          :aria-label="`認識藝術家 ${artist.name}`"
          >MORE</NuxtLink
        >
      </article>
    </SwiperSlide>
  </Swiper>
</template>

<style scoped>
.artist-slide {
  width: 100%;
}
.artist-card {
  display: grid;
}
.artist-photo,
.artist-name,
.artist-more {
  grid-area: 1 / 1;
}
.artist-photo {
  width: 100%;
  aspect-ratio: 336 / 232;
  object-fit: cover;
}
.artist-name {
  margin: 24px;
  color: white;
  font: 400 2rem/34px var(--font-display);
}
.artist-bio {
  margin-top: 16px;
  padding: 24px;
  background: rgb(255 255 255 / 85%);
}
.artist-more {
  align-self: end;
  justify-self: end;
  margin: 8px;
}
@media (min-width: 768px) {
  .artist-slide {
    width: 20%;
    aspect-ratio: calc(0.2 / 0.75 * 636) / 439;
  }
  .artist-card {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100%;
    height: calc(262 / 439 * 100%);
    grid-template-rows: minmax(0, 1fr);
    translate: -50% -50%;
    transition:
      width 300ms ease-out,
      height 300ms ease-out;
  }
  .swiper-slide-active .artist-card {
    width: 375%;
    height: 100%;
  }
  .artist-photo {
    height: 100%;
    min-height: 0;
    aspect-ratio: auto;
    transition: filter 300ms ease-out;
  }
  .artist-name {
    max-width: 258px;
    font-size: 5rem;
    line-height: 85px;
  }
  .artist-bio {
    position: absolute;
    bottom: 24px;
    left: 24px;
    width: 307px;
    margin-top: 0;
  }
  .artist-more {
    margin: 24px;
  }
  .artist-slide:not(.swiper-slide-active) {
    cursor: pointer;
  }
  .artist-slide:not(.swiper-slide-active) .artist-photo {
    filter: grayscale(1);
  }
  .artist-slide:not(.swiper-slide-active)
    :is(.artist-name, .artist-bio, .artist-more) {
    visibility: hidden;
  }
}
@media (min-width: 1280px) {
  .artist-slide {
    width: calc(306 / 1296 * 100%);
    aspect-ratio: 306 / 439;
  }
  .swiper-slide-active .artist-card {
    width: calc(636 / 306 * 100%);
  }
}
</style>
