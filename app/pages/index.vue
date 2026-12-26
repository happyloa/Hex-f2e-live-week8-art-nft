<script setup lang="ts">
import {
  artistPath,
  artPath,
  collectionPath,
  formatNumber,
  getArtist,
  getArtwork,
  latestIds,
  leaderIds,
} from "~/data/catalog";

useHead({ title: "首頁" });
const { openWallet } = useWallet();
const hero = ["flowing-gaze", "ocean-wave", "window-birds"].map((id) => {
  const artwork = getArtwork(id)!;
  return {
    ...artwork,
    creator: getArtist(artwork.artist)!,
    collectionHref: collectionPath(artwork.collection!),
  };
});
const leaders = leaderIds.map((id) => {
  const artwork = getArtwork(id)!;
  return { ...artwork, creator: getArtist(artwork.artist)! };
});
const latest = latestIds.map((id) => getArtwork(id)!);
const guide = [
  {
    title: "設置你的錢包",
    copy: ["設置好您選擇的錢包後", "點擊右上角的錢包圖標進行連接"],
    icon: "wallet",
  },
  {
    title: "創建您的主頁",
    copy: ["註冊成為會員，編輯您的資料", "讓大家了解你"],
    icon: "pen-ruler",
  },
  {
    title: "添加你的 NFT",
    copy: ["上傳你的作品", "添加標題和描述"],
    icon: "icons",
  },
  {
    title: "列出它們出售",
    copy: ["選擇出售 NFT 的方式", "並設定價格，等待有緣人"],
    icon: "tags",
  },
] as const;
</script>

<template>
  <div>
    <section class="hero site-shell" aria-label="推薦系列">
      <div class="hero-rail" aria-hidden="true">
        <span class="font-display text-5xl/[52px]">Recommend</span>
        <span class="text-xl font-bold tracking-[0.333em]">推薦系列</span>
      </div>
      <article
        v-for="(item, index) in hero"
        :key="item.id"
        class="hero-item"
        :class="{ 'hero-main': index === 0 }"
      >
        <NuxtLink
          :to="item.collectionHref"
          class="hero-media"
          :aria-label="`探索${item.title}`"
        >
          <ArtPicture
            :name="item.image"
            :priority="index === 0"
            class="absolute inset-0 size-full object-cover"
            :sizes="
              index === 0
                ? '(min-width: 1280px) 756px, (min-width: 768px) 55vw, 100vw'
                : '(min-width: 1280px) 330px, (min-width: 768px) 24vw, 100vw'
            "
          />
        </NuxtLink>
        <div class="hero-copy">
          <NuxtLink
            :to="artistPath(item.creator.id)"
            class="self-start font-display text-lg/4.75 hover:underline"
            >{{ item.creator.name }}</NuxtLink
          >
          <component :is="index === 0 ? 'h1' : 'h2'" class="hero-title">{{
            item.title
          }}</component>
          <p class="mt-6 mb-6 max-md:pr-px md:mb-10">{{ item.description }}</p>
          <NuxtLink
            :to="item.collectionHref"
            class="more mt-auto self-end"
            :aria-label="`查看系列 ${item.title}`"
            >MORE</NuxtLink
          >
        </div>
      </article>
    </section>

    <section v-reveal class="site-shell site-section">
      <SectionRail english="Ranking" label="市價排行榜" href="/ranking" />
      <ol class="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <li v-for="(entry, index) in leaders" :key="entry.id">
          <NuxtLink
            :to="artPath(entry.id)"
            class="panel rank-card"
            :class="{ prominent: index < 3 }"
            :aria-label="`第 ${index + 1} 名 ${entry.title}`"
          >
            <span class="rank-number">{{ index + 1 }}</span>
            <span class="rank-media">
              <ArtPicture
                :name="entry.image"
                class="size-full object-cover"
                :class="{ 'lg:object-top': index === 0 }"
                sizes="(min-width: 1024px) 416px, 116px"
              />
              <span class="rank-hover"
                ><span class="more more-active">MORE</span></span
              >
            </span>
            <h3 class="rank-title">{{ entry.title }}</h3>
            <p class="rank-meta">
              {{ entry.creator.name }}
              <span class="flex items-center gap-2"
                ><AppIcon name="ethereum" />{{
                  formatNumber(entry.price)
                }}</span
              >
            </p>
          </NuxtLink>
        </li>
      </ol>
    </section>

    <section v-reveal class="site-shell site-section">
      <SectionRail english="Artist" label="熱門藝術家" href="/artist" />
      <ArtistCarousel />
    </section>

    <section v-reveal class="site-shell site-section">
      <SectionRail english="Artwork" label="最新藝術品" href="/explore" />
      <ArtGallery :items="latest" :limit="{ mobile: 6, desktop: 8 }" />
    </section>

    <section
      v-reveal
      class="site-section text-center"
      aria-labelledby="join-title"
    >
      <h2 id="join-title" class="font-display text-3xl/8.5 md:text-5xl/12.5">
        Join Us
      </h2>
      <p class="mt-4 text-xl font-bold">創建並出售你的藝術品</p>
      <div class="mt-[30px] border-t-4 border-ink pt-[5px] md:mt-[38px]">
        <div class="border-t border-ink">
          <ul
            class="site-shell grid gap-12 py-12 md:grid-cols-2 md:gap-x-6 md:py-20 lg:grid-cols-4"
          >
            <li v-for="step in guide" :key="step.title">
              <div class="grid h-10 place-items-center text-accent">
                <AppIcon :name="step.icon" />
              </div>
              <h3 class="mt-4 text-lg font-bold">
                <button
                  v-if="step.icon === 'wallet'"
                  class="font-bold hover:underline"
                  type="button"
                  @click="openWallet"
                >
                  {{ step.title }}
                </button>
                <template v-else>{{ step.title }}</template>
              </h3>
              <p class="mt-6">{{ step.copy[0] }}<br />{{ step.copy[1] }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-rail {
  display: none;
}
.hero-item {
  border-bottom: 2px solid;
  background: white;
}
.hero-media {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 360 / 372;
}
.hero-media > img {
  transition: scale 300ms ease-out;
}
.hero-media:hover > img {
  scale: 1.03;
}
.hero-main .hero-media {
  aspect-ratio: 360 / 238;
}
.hero-copy {
  display: flex;
  min-height: 271px;
  flex-direction: column;
  padding: 32px 12px 22px;
}
.hero-main .hero-copy {
  min-height: 255px;
  padding-bottom: 30px;
}
.hero-title {
  margin-top: 8px;
  font-size: 1.5rem;
  line-height: 35px;
  font-weight: 700;
}
.rank-card {
  display: grid;
  height: 91px;
  grid-template:
    "number media title" 57px
    "number media meta" 32px / 37px 87px minmax(0, 1fr);
}
.rank-number {
  grid-area: number;
  align-self: center;
  padding-bottom: 9px;
  font: 400 1.5rem/1 var(--font-number);
  text-align: center;
}
.rank-media {
  position: relative;
  grid-area: media;
  overflow: hidden;
  border-inline: 1px solid;
}
.rank-title {
  overflow: hidden;
  grid-area: title;
  align-self: center;
  padding-inline: 8px;
  font-size: 1.125rem;
  line-height: 26px;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rank-meta {
  display: flex;
  grid-area: meta;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid;
  padding-inline: 8px 7px;
  font: 400 1rem/17px var(--font-display);
}
.rank-hover {
  position: absolute;
  inset: 0;
  background: rgb(0 0 0 / 70%);
  opacity: 0;
  transition: opacity 300ms ease-out;
}
.rank-card:is(:hover, :focus-visible) .rank-hover {
  opacity: 1;
}
.rank-hover .more {
  width: 100%;
  min-width: 0;
  height: 100%;
  border: 0;
  background: transparent;
}
.rank-hover .more::after {
  right: 0;
  bottom: 0;
  background: var(--color-accent);
}
@media (max-width: 767px) {
  .hero {
    width: 100%;
  }
}
@media (min-width: 768px) {
  .hero {
    --rail: 72px;
    display: grid;
    margin-top: 40px;
    grid-template-columns: var(--rail) calc(50% - var(--rail)) 50%;
    outline: 1px solid;
    outline-offset: -1px;
  }
  .hero-rail {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-top: 24px;
    background: var(--color-ink);
    color: white;
    writing-mode: vertical-rl;
  }
  .hero-item {
    display: grid;
    min-height: 340px;
    border-bottom: 0;
    grid-template-columns: minmax(0, 320fr) minmax(0, 328fr);
  }
  .hero-item .hero-media {
    aspect-ratio: auto;
  }
  .hero-item:nth-of-type(2) {
    grid-column: 1 / 3;
    border-right: 1px solid;
  }
  .hero-item:not(.hero-main) .hero-media {
    order: 1;
  }
  .hero-main {
    min-height: 500px;
    grid-column: 2 / -1;
    grid-template-columns: minmax(0, 756fr) minmax(280px, 440fr);
    border-bottom: 1px solid;
  }
  .hero-copy,
  .hero-main .hero-copy {
    min-height: 0;
    padding: 48px 24px 24px;
  }
  .hero-main .hero-copy {
    padding-top: 80px;
  }
  .rank-card {
    grid-template-columns: 53px 87px minmax(0, 1fr);
  }
  .rank-title,
  .rank-meta {
    padding-inline: 16px 15px;
  }
}
@media (min-width: 1024px) {
  .hero-title {
    font-size: 2rem;
    line-height: 46px;
  }
  .prominent {
    position: relative;
    height: auto;
    grid-template:
      "media" auto
      "title" 58px
      "meta" 32px / minmax(0, 1fr);
  }
  .prominent .rank-media {
    aspect-ratio: 414 / 374;
    border-inline: 0;
  }
  .prominent .rank-number {
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    width: 63px;
    height: 63px;
    border-right: 1px solid;
    border-bottom: 1px solid;
    padding: 0;
    background: white;
    font-size: 2rem;
    line-height: 60px;
  }
  .prominent .rank-title {
    align-self: stretch;
    border-top: 1px solid;
    line-height: 57px;
  }
  .prominent .rank-hover {
    background: rgb(0 0 0 / 50%);
  }
  .prominent .rank-hover .more {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 132px;
    height: 35px;
    border: 1px solid var(--color-ink);
    background: var(--color-accent);
  }
  .prominent .rank-hover .more::after {
    background: var(--color-ink);
  }
}
@media (min-width: 1280px) {
  .hero {
    --rail: 100px;
  }
  .hero-item:not(.hero-main) {
    grid-template-columns: 320px minmax(0, 1fr);
  }
  .hero-main .hero-title {
    font-size: min(3rem, 100vw / 30);
    line-height: calc(70 / 48);
  }
}
</style>
