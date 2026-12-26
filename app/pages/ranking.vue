<script setup lang="ts">
import {
  artPath,
  formatNumber,
  formatPercent,
  marketRanking,
} from "~/data/catalog";

useHead({
  title: "市值排行榜",
  meta: [
    {
      name: "description",
      content: "比較 NFT 藝術作品的價值、漲跌幅與地板價。",
    },
  ],
});
const expanded = ref<string[]>([]);

const trend = (value: number) => (value > 0 ? "text-up" : "text-accent");
const entries = marketRanking.map((entry) => ({
  ...entry,
  price: formatNumber(entry.price, 2),
  metrics: [
    {
      name: "24h%",
      text: formatPercent(entry.day),
      trend: trend(entry.day),
    },
    {
      name: "7d%",
      text: formatPercent(entry.week),
      trend: trend(entry.week),
    },
    { name: "地板價", text: entry.floor.toFixed(2), isPrice: true },
    { name: "擁有者", text: entry.owners },
    { name: "作品數量", text: entry.items },
  ],
}));

function toggle(id: string) {
  expanded.value = expanded.value.includes(id)
    ? expanded.value.filter((item) => item !== id)
    : [...expanded.value, id];
}
</script>

<template>
  <div class="site-shell page-space">
    <header class="text-center">
      <h1 class="text-3xl font-bold md:text-5xl">市價排行榜</h1>
      <p class="mt-4 md:mt-6">NFT系列藝術作品排行榜！全球注目指標</p>
    </header>
    <table class="rank-table">
      <caption class="sr-only">
        藝術品市值排行
      </caption>
      <thead>
        <tr>
          <th scope="col"><span class="sr-only">排名</span></th>
          <th scope="col">系列作品名稱</th>
          <th scope="col">價值</th>
          <th
            v-for="metric in entries[0]!.metrics"
            :key="metric.name"
            scope="col"
          >
            {{ metric.name }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(entry, index) in entries" :key="entry.artwork.id">
          <td class="rank-number">{{ index + 1 }}</td>
          <th scope="row">
            <NuxtLink
              :to="artPath(entry.artwork.id)"
              class="flex items-center gap-4 px-4 hover:underline"
            >
              <ArtPicture
                :name="entry.artwork.image"
                class="size-12 shrink-0 rounded-full object-cover"
                sizes="72px"
              />
              {{ entry.artwork.title }}
            </NuxtLink>
          </th>
          <td>
            <span class="price min-w-18"
              ><AppIcon name="ethereum" class="h-[15px]" />{{
                entry.price
              }}</span
            >
          </td>
          <td
            v-for="metric in entry.metrics"
            :key="metric.name"
            :class="metric.trend"
          >
            <span v-if="metric.isPrice" class="price min-w-[50px]"
              ><AppIcon name="ethereum" class="h-[15px]" />{{
                metric.text
              }}</span
            >
            <template v-else>{{ metric.text }}</template>
          </td>
        </tr>
      </tbody>
    </table>
    <ol class="mt-8 lg:hidden">
      <li
        v-for="(entry, index) in entries"
        :key="entry.artwork.id"
        class="rank-row"
      >
        <div class="rank-summary">
          <span class="rank-number">{{ index + 1 }}</span>
          <NuxtLink
            :to="artPath(entry.artwork.id)"
            class="flex min-w-0 items-center gap-2 pl-2 text-sm font-bold hover:underline"
          >
            <ArtPicture
              :name="entry.artwork.image"
              class="size-12 shrink-0 rounded-full object-cover"
              sizes="72px"
            />
            {{ entry.artwork.title }}
          </NuxtLink>
          <span class="price px-2 font-display text-xl/[21px]"
            ><AppIcon name="ethereum" class="h-[15px]" />{{ entry.price }}</span
          >
          <button
            type="button"
            class="rank-toggle"
            :aria-label="`${entry.artwork.title}市值資訊`"
            :aria-expanded="expanded.includes(entry.artwork.id)"
            :aria-controls="`rank-${entry.artwork.id}`"
            @click="toggle(entry.artwork.id)"
          >
            <AppIcon
              :name="expanded.includes(entry.artwork.id) ? 'minus' : 'plus'"
            />
          </button>
        </div>
        <div
          :id="`rank-${entry.artwork.id}`"
          class="rank-details"
          :class="{ open: expanded.includes(entry.artwork.id) }"
        >
          <dl>
            <div v-for="metric in entry.metrics" :key="metric.name">
              <dt class="text-sm">{{ metric.name }}</dt>
              <dd
                class="mt-2 flex items-center justify-center gap-1 font-display text-xl/[21px]"
                :class="metric.trend"
              >
                <AppIcon
                  v-if="metric.isPrice"
                  name="ethereum"
                  class="h-[15px]"
                />{{ metric.text }}
              </dd>
            </div>
          </dl>
        </div>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.rank-table {
  display: none;
  width: 100%;
  margin-top: 48px;
  border-collapse: collapse;
  table-layout: fixed;
  text-align: right;
}
.rank-table thead {
  height: 40px;
  vertical-align: top;
}
.rank-table thead th {
  padding-right: 24px;
  font-weight: 400;
}
.rank-table th:first-child {
  width: calc(54 / 1296 * 100%);
}
.rank-table thead th:nth-child(2) {
  width: calc(416 / 1296 * 100%);
  padding-left: 10px;
  text-align: left;
}
.rank-table tbody tr {
  height: 79px;
  border: 1px solid;
  background: white;
}
.rank-table tbody th {
  text-align: left;
}
.rank-table td:not(.rank-number) {
  padding-right: 24px;
  font: 400 1.25rem/21px var(--font-display);
}
.rank-number {
  border-right: 1px solid;
  font: 400 1.5rem/1 var(--font-number);
  text-align: center;
}
.price {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.rank-row {
  border: 1px solid;
  background: white;
}
.rank-row + .rank-row {
  border-top: 0;
}
.rank-summary {
  position: relative;
  display: grid;
  height: 78px;
  align-items: center;
  grid-template-columns: 38px minmax(0, 1fr) auto;
}
.rank-summary > .rank-number {
  display: grid;
  height: 100%;
  align-items: center;
}
.rank-toggle {
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  width: 44px;
  height: 28px;
  align-items: end;
  justify-items: end;
  padding: 5px;
  color: white;
}
.rank-toggle::before {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 32px;
  height: 32px;
  background: var(--color-ink);
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
  content: "";
  transition: background-color 300ms ease-out;
}
.rank-toggle[aria-expanded="true"]::before {
  background: var(--color-accent);
}
.rank-toggle > svg {
  position: relative;
  height: 10px;
}
.rank-toggle:focus-visible {
  outline-offset: -2px;
}
.rank-details {
  display: grid;
  visibility: hidden;
  grid-template-rows: 0fr;
  transition:
    grid-template-rows 300ms ease-out,
    visibility 300ms;
}
.rank-details.open {
  visibility: visible;
  grid-template-rows: 1fr;
}
.rank-details > dl {
  display: flex;
  overflow: hidden;
  flex-wrap: wrap;
  justify-content: center;
  padding-inline: 15px;
  text-align: center;
}
.rank-details.open > dl {
  border-top: 1px solid;
}
.rank-details > dl > div {
  width: calc(100% / 3);
  height: 65px;
  padding-top: 16px;
}
.rank-details > dl > div:last-child {
  margin-bottom: 16px;
}
@media (min-width: 1024px) {
  .rank-table {
    display: table;
  }
}
</style>
