<script setup lang="ts">
import {
  artPath,
  artworks,
  collectionPath,
  collections,
  getArtist,
  getArtwork,
  latestIds,
  queryText,
} from "~/data/catalog";

definePageMeta({ key: (route) => route.path });
const route = useRoute();
const artist = getArtist(String(route.params.id));
if (!artist)
  throw createError({
    statusCode: 404,
    message: "找不到藝術家",
    fatal: true,
  });

useHead({
  title: artist.name,
  meta: [{ name: "description", content: artist.bio }],
});
const showCollection = computed(
  () => queryText(route.query.tab) === "collection",
);
const tabs = computed(() => [
  {
    english: "Art Works",
    label: "系列作品",
    to: { path: route.path },
    active: !showCollection.value,
  },
  {
    english: "Collection",
    label: "收藏品",
    to: { path: route.path, query: { tab: "collection" } },
    active: showCollection.value,
  },
]);
const statLabels = ["販售中", "地板價格", "7 日成交", "30 日成交"];
const socialIcons = ["discord", "facebook", "website", "twitter"] as const;
const individualWorks = artworks.filter(
  (item) => item.artist === artist.id && !item.collection,
);
const series = collections
  .filter((item) => item.artist === artist.id)
  .map((item) => ({
    ...item,
    name: item.cardName ?? item.name,
    works: item.covers.map((id) => getArtwork(id)!),
  }));
const collected =
  artist.id === "michael"
    ? latestIds.map((id) => getArtwork(id)!)
    : artist.stats
      ? artworks.filter((item) => item.artist !== artist.id).slice(0, 8)
      : [];
</script>

<template>
  <div class="site-shell page-space">
    <section
      class="grid gap-4 lg:gap-6"
      :class="{ 'with-stats': artist.stats }"
    >
      <div class="panel profile">
        <ArtPicture
          :name="artist.image"
          :alt="artist.stats ? artist.name : ''"
          priority
          class="profile-photo"
          sizes="(min-width: 1024px) 416px, 100vw"
        />
        <div class="profile-copy">
          <div class="flex items-center justify-between gap-2">
            <h1 class="font-display text-3xl/8.5 md:text-5xl/12.5">
              {{ artist.name }}
            </h1>
            <div
              v-if="artist.id === 'michael'"
              class="flex gap-2"
              aria-hidden="true"
            >
              <AppIcon v-for="icon in socialIcons" :key="icon" :name="icon" />
            </div>
          </div>
          <p class="mt-2 font-display text-base/4.25 md:mt-4">
            {{ artist.address }}
          </p>
          <p class="mt-[25px]">{{ artist.bio }}</p>
        </div>
      </div>
      <dl v-if="artist.stats" class="panel stats">
        <div v-for="(label, index) in statLabels" :key="label">
          <dt class="font-bold">{{ label }}</dt>
          <dd class="font-display text-3xl/8.5">
            {{ artist.stats[index] }}
            <span v-if="index" class="text-2xl/8.5">ETH</span>
          </dd>
        </div>
      </dl>
    </section>
    <nav class="tabs" aria-label="藝術家內容">
      <NuxtLink
        v-for="tab in tabs"
        :key="tab.label"
        :to="tab.to"
        :aria-current="tab.active ? 'page' : undefined"
        class="tab"
        :class="{ active: tab.active }"
      >
        <span class="font-display text-3xl/8.5 md:text-5xl/12.5">{{
          tab.english
        }}</span>
        <span class="text-xl font-bold max-md:sr-only">{{ tab.label }}</span>
      </NuxtLink>
    </nav>
    <ArtGallery v-if="showCollection && collected.length" :items="collected" />
    <div v-else-if="showCollection" class="panel p-6 text-center">
      <p>目前沒有收藏品。</p>
      <NuxtLink to="/explore" class="more mt-4">探索作品</NuxtLink>
    </div>
    <ArtGallery v-else-if="individualWorks.length" :items="individualWorks" />
    <div v-else class="grid gap-4 md:gap-10">
      <article
        v-for="item in series"
        :key="item.id"
        v-reveal
        class="series-card"
      >
        <div class="series-copy">
          <h2 class="text-2xl font-bold">{{ item.name }}</h2>
          <p class="mt-4">{{ item.description }}</p>
        </div>
        <div class="series-art">
          <NuxtLink
            v-for="work in item.works"
            :key="work.id"
            :to="artPath(work.id)"
            class="series-frame"
            :aria-label="`查看作品 ${work.title}`"
          >
            <ArtPicture
              :name="work.image"
              class="absolute inset-0 size-full object-cover"
              :class="{ 'object-[50%_20%]': item.works.length < 4 }"
              :sizes="`(min-width: 768px) ${Math.ceil(92 / item.works.length)}vw, 88vw`"
            />
          </NuxtLink>
        </div>
        <NuxtLink
          :to="collectionPath(item.id)"
          class="more series-more"
          :aria-label="`查看系列 ${item.name}`"
          >MORE</NuxtLink
        >
      </article>
    </div>
  </div>
</template>

<style scoped>
.profile-photo {
  width: 100%;
  aspect-ratio: 334 / 213;
  border-bottom: 1px solid;
  object-fit: cover;
}
.profile-copy {
  padding: 23px 15px;
}
.stats > div {
  display: flex;
  height: 66px;
  align-items: center;
  justify-content: space-between;
  padding-inline: 23px;
}
.stats > div:first-child {
  height: 64px;
}
.stats > div + div {
  border-top: 1px solid;
}
.tabs {
  display: flex;
  margin-block: 40px 24px;
}
.tabs::after {
  flex: 1;
  border-bottom: 1px solid;
  content: "";
}
.tab {
  display: flex;
  align-items: end;
  gap: 16px;
  border: 1px solid transparent;
  border-bottom-color: var(--color-ink);
  padding: 15px;
  color: var(--color-muted);
  white-space: nowrap;
  transition: color 300ms ease-out;
}
.tab.active {
  border-color: var(--color-ink);
  border-bottom-color: transparent;
}
.tab:is(.active, :hover) {
  color: var(--color-ink);
}
.series-card {
  position: relative;
  isolation: isolate;
  display: grid;
  gap: 24px;
  padding: 32px 16px;
}
/* 白底卡片與兩側黑色折角 */
.series-card::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  border: 1px solid;
  background:
    linear-gradient(135deg, var(--color-ink) 50%, transparent 50%) left top /
      24px 24px no-repeat border-box,
    linear-gradient(225deg, var(--color-ink) 50%, transparent 50%) right top /
      24px 24px no-repeat border-box,
    white;
  content: "";
}
.series-frame {
  position: relative;
  display: block;
  aspect-ratio: 304 / 313;
}
.series-frame:not(:first-child) {
  display: none;
}
.series-frame::after {
  position: absolute;
  inset: 0;
  border: 10px solid var(--color-ink);
  content: "";
  transition: border-color 300ms ease-out;
}
.series-frame:is(:hover, :focus-visible)::after {
  border-color: var(--color-accent);
}
.series-more {
  justify-self: center;
  margin-top: -8px;
}
@media (min-width: 768px) {
  .tabs {
    margin-block: 81px 40px;
  }
  .tab {
    padding: 15px 23px;
  }
  .series-card {
    gap: 48px;
    padding: 48px 32px 0;
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .series-card::before {
    bottom: 48px;
  }
  .series-copy {
    max-width: 856px;
  }
  /* 不論幾件作品都填滿同一列，高度與設計稿的四件相同 */
  .series-art {
    display: grid;
    aspect-ratio: 1076 / 270;
    gap: 8px;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    grid-column: 1 / -1;
    grid-row: 2;
  }
  .series-frame,
  .series-frame:not(:first-child) {
    display: block;
    aspect-ratio: auto;
  }
  .series-more {
    margin-top: 0;
    align-self: end;
  }
}
@media (min-width: 1024px) {
  .with-stats {
    grid-template-columns: minmax(0, 966fr) minmax(0, 306fr);
  }
  .profile {
    display: grid;
    min-height: 264px;
    grid-template-columns: minmax(0, 416fr) minmax(0, 550fr);
  }
  .profile-photo {
    height: 0;
    min-height: 100%;
    border-right: 1px solid;
    border-bottom: 0;
  }
  .profile-copy {
    padding: 23px 24px;
  }
  .tab {
    padding-inline: 47px;
  }
}
@media (min-width: 1280px) {
  .series-card {
    padding-inline: 110px;
  }
}
</style>
