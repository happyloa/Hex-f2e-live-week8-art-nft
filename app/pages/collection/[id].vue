<script setup lang="ts">
import {
  artistPath,
  artworks,
  getArtist,
  getCollection,
  queryText,
} from "~/data/catalog";
import { filterQuery, matchesFilters, readFilters } from "~/data/filters";

definePageMeta({ key: (route) => route.path });
const route = useRoute();
const router = useRouter();
const collection = getCollection(String(route.params.id));
if (!collection)
  throw createError({
    statusCode: 404,
    message: "找不到藝術品系列",
    fatal: true,
  });

const artist = getArtist(collection.artist)!;
useHead({
  title: collection.name,
  meta: [{ name: "description", content: collection.description }],
});
const all = artworks.filter((item) => item.collection === collection.id);
const showTraits = all.some((item) => item.traits);
const stats = ["項目", "擁有者", "底價", "總額"].map((label, index) => ({
  label,
  value: collection.stats[index],
  isPrice: label === "底價",
}));
const sorts = [
  { id: "latest", text: "最新上架" },
  { id: "price-asc", text: "價格由低到高" },
  { id: "price-desc", text: "價格由高到低" },
  { id: "name", text: "作品名稱" },
];
const pageSize = { mobile: 8, desktop: 6 };

const applied = computed(() => readFilters(route.query));
const draft = ref(readFilters(route.query));
const filterOpen = ref(false);
const filterError = ref("");
let submitted = "";
const showAll = ref(false);
const resultCount = ref<HTMLElement>();
const showAllRow = ref<HTMLElement>();
const filterDocked = ref(false);

const activeCount = computed(
  () => Object.values(filterQuery(applied.value)).filter(Boolean).length,
);
const sort = computed(() => {
  const current = queryText(route.query.sort);
  return sorts.some(({ id }) => id === current) ? current : "latest";
});
const results = computed(() => {
  const items = all.filter((item) => matchesFilters(item, applied.value));
  if (sort.value === "price-asc")
    return items.sort((a, b) => a.price - b.price);
  if (sort.value === "price-desc")
    return items.sort((a, b) => b.price - a.price);
  if (sort.value === "name")
    return items.sort((a, b) => a.title.localeCompare(b.title, "zh-Hant"));
  return items;
});

// 還有作品沒顯示時，頁尾留白改放「顯示全部作品」。
const hasMore = computed(() => ({
  mobile: results.value.length > pageSize.mobile,
  desktop: results.value.length > pageSize.desktop,
}));

// 自己送出的條件不必重設，才不會蓋掉換網址期間輸入的值。
watch(applied, (filters) => {
  const isOwnChange = JSON.stringify(filters) === submitted;
  submitted = "";
  if (!isOwnChange) resetDraft();
});

function resetDraft() {
  draft.value = readFilters(route.query);
  filterError.value = "";
}

// 捲到「顯示全部作品」時，篩選按鈕改停在它旁邊，不遮住頁尾文字。
watch(showAllRow, (row, _, onCleanup) => {
  filterDocked.value = false;
  if (!row) return;
  const observer = new IntersectionObserver((entries) => {
    filterDocked.value = entries.at(-1)!.isIntersecting;
  });
  observer.observe(row);
  onCleanup(() => observer.disconnect());
});

// 篩選視窗只在小螢幕出現。
onBreakpoint(1024, () => {
  filterOpen.value = false;
});

function openFilters() {
  resetDraft();
  filterOpen.value = true;
}

async function applyFilters() {
  const { min, max } = draft.value;
  if (min !== "" && max !== "" && min > max) {
    filterError.value = "最低價格需小於或等於最高價格。";
    return;
  }
  filterError.value = "";
  filterOpen.value = false;
  const query = filterQuery(draft.value);
  submitted = JSON.stringify(readFilters(query));
  await router.replace({ query: { ...route.query, ...query } });
}

// 清除按鈕會跟著消失，焦點改放在件數上。
async function clearFilters() {
  draft.value = readFilters({});
  await applyFilters();
  resultCount.value?.focus();
}

function changeSort(event: Event) {
  const { value } = event.target as HTMLSelectElement;
  void router.replace({
    query: { ...route.query, sort: value === "latest" ? undefined : value },
  });
}
</script>

<template>
  <div
    class="site-shell page-space layout"
    :class="{
      'max-md:pb-0': hasMore.mobile,
      'md:pb-0': hasMore.desktop,
    }"
  >
    <aside class="hidden self-start lg:block" aria-label="系列作品篩選">
      <form
        class="bg-white outline -outline-offset-1"
        @change="applyFilters"
        @submit.prevent="applyFilters"
      >
        <CollectionFilters
          v-model="draft"
          :show-traits="showTraits"
          :error="filterError"
        />
      </form>
    </aside>
    <div class="min-w-0">
      <header class="intro">
        <div>
          <NuxtLink
            :to="artistPath(artist.id)"
            class="inline-flex items-center gap-4 align-top font-display text-base/4.25 hover:underline"
          >
            <ArtPicture
              :name="artist.image"
              class="size-8 rounded-full object-cover"
              sizes="48px"
            />{{ artist.name }}
          </NuxtLink>
          <h1 class="mt-1 text-3xl font-bold">{{ collection.name }}</h1>
          <p class="mt-2">{{ collection.description }}</p>
        </div>
        <dl class="panel stats">
          <div v-for="stat in stats" :key="stat.label">
            <dt class="text-sm md:text-base">{{ stat.label }}</dt>
            <dd class="font-display text-xl/[21px] md:text-2xl/[25px]">
              <AppIcon v-if="stat.isPrice" name="ethereum" class="h-[15px]" />
              {{ stat.value }}
            </dd>
          </div>
        </dl>
      </header>
      <div class="toolbar">
        <p
          ref="resultCount"
          role="status"
          tabindex="-1"
          :class="{ 'sr-only focus-visible:not-sr-only': !activeCount }"
        >
          {{ results.length }} 件作品
        </p>
        <button
          v-if="activeCount"
          type="button"
          class="underline underline-offset-4 hover:text-accent"
          @click="clearFilters"
        >
          清除篩選
        </button>
        <label class="sort choice">
          <span class="sr-only">作品排序</span>
          <select :value="sort" @change="changeSort">
            <option v-for="item in sorts" :key="item.id" :value="item.id">
              {{ item.text }}
            </option>
          </select>
          <AppIcon name="sort" class="pointer-events-none" />
        </label>
      </div>
      <ArtGallery
        v-if="results.length"
        id="collection-results"
        :items="results"
        :columns="3"
        :limit="showAll ? undefined : pageSize"
        :price-currency="applied.currency === 'BNB' ? 'BNB' : undefined"
      />
      <div v-else class="panel p-8 text-center">
        <p class="mb-4">沒有符合篩選條件的作品。</p>
        <button type="button" class="more" @click="clearFilters">
          清除條件
        </button>
      </div>
      <div
        v-if="hasMore.desktop"
        ref="showAllRow"
        class="show-all"
        :class="{ 'max-md:hidden': !hasMore.mobile }"
      >
        <button
          type="button"
          class="more"
          aria-controls="collection-results"
          :aria-expanded="showAll"
          @click="showAll = !showAll"
        >
          {{ showAll ? "收合其他作品" : "顯示全部作品" }}
        </button>
      </div>
    </div>
    <!-- 作品少時停在頁尾上方，不遮住頁尾文字 -->
    <button
      class="filter-trigger"
      :class="[
        hasMore.mobile
          ? 'max-md:fixed'
          : 'max-md:sticky max-md:mt-6 max-md:-mb-4',
        hasMore.desktop ? 'md:fixed' : 'md:sticky md:mt-6 md:-mb-4',
        { docked: filterDocked },
      ]"
      type="button"
      @click="openFilters"
    >
      篩選條件
      <span v-if="activeCount" class="font-display">{{ activeCount }}</span>
    </button>
    <AppDialog :open="filterOpen" title="篩選條件" @close="filterOpen = false">
      <form class="flex flex-1 flex-col" @submit.prevent="applyFilters">
        <CollectionFilters
          v-model="draft"
          :show-traits="showTraits"
          :error="filterError"
        />
        <button
          type="submit"
          class="action sticky bottom-0 mt-auto h-12 w-full"
        >
          確認
        </button>
      </form>
    </AppDialog>
  </div>
</template>

<style scoped>
.layout {
  position: relative;
}
.stats {
  display: grid;
  height: 77px;
  margin-top: 16px;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.stats > div {
  position: relative;
  display: grid;
  padding-top: 15px;
  justify-items: center;
  align-content: start;
  gap: 4px;
}
/* 欄位之間只有上下兩段短分隔線 */
.stats > div + div::before {
  position: absolute;
  inset-block: 0;
  left: 0;
  width: 1px;
  background:
    linear-gradient(var(--color-ink) 0 0) top / 1px 20px no-repeat,
    linear-gradient(var(--color-ink) 0 0) bottom / 1px 20px no-repeat;
  content: "";
}
.stats dd {
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.toolbar {
  display: flex;
  margin-block: 40px 24px;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.sort {
  position: relative;
  display: flex;
  min-width: 156px;
  margin-left: auto;
  align-items: center;
}
.sort > select {
  height: 100%;
  flex: 1;
  appearance: none;
  padding: 0 53px 0 37px;
  field-sizing: content;
}
.sort > svg {
  position: absolute;
  right: 37px;
}
.show-all {
  display: flex;
  height: 40px;
  align-items: center;
  justify-content: center;
  /* 右半邊留給停靠的篩選按鈕 */
  padding-right: 150px;
}
.filter-trigger {
  z-index: 10;
  bottom: 16px;
  right: var(--scrollbar-gap, 0px);
  left: 0;
  display: flex;
  width: 171px;
  height: 40px;
  margin-inline: auto;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: var(--color-ink);
  color: white;
}
.filter-trigger.docked {
  position: absolute;
  bottom: 2.5px;
  right: auto;
  left: calc(50% + 4px);
  width: 142px;
  height: 35px;
}
@media (min-width: 768px) {
  .stats {
    height: 92px;
  }
  .stats > div {
    gap: 10px;
  }
  .toolbar {
    margin-block: 40px;
  }
  .sort {
    min-width: 0;
  }
  .sort > select {
    padding: 0 39px 0 23px;
  }
  .sort > svg {
    right: 23px;
  }
  .show-all {
    height: 80px;
  }
  .filter-trigger.docked {
    bottom: 22.5px;
  }
}
@media (min-width: 1024px) {
  .layout {
    display: grid;
    grid-template-columns: minmax(258px, 306fr) minmax(0, 966fr);
    gap: 24px;
  }
  .show-all {
    padding-right: 0;
  }
  .filter-trigger {
    display: none;
  }
}
@media (min-width: 1280px) {
  .intro {
    display: grid;
    align-items: end;
    grid-template-columns: minmax(0, 526fr) minmax(0, 418fr);
    gap: 22px;
  }
}
</style>
