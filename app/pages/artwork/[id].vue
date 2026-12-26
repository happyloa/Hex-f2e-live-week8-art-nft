<script setup lang="ts">
import {
  artistPath,
  artworks,
  collectionPath,
  formatNumber,
  getArtist,
  getArtwork,
} from "~/data/catalog";
import { traitGroups } from "~/data/filters";

definePageMeta({ key: (route) => route.path });
const route = useRoute();
const artwork = getArtwork(String(route.params.id));
if (!artwork)
  throw createError({
    statusCode: 404,
    message: "找不到藝術品",
    fatal: true,
  });

const artist = getArtist(artwork.artist)!;
useHead({
  title: artwork.title,
  meta: [{ name: "description", content: artwork.description }],
});

const { wallet, openWallet } = useWallet();
const { bids, addBid } = useDemoBids(artwork.id);
const bidOpen = ref(false);
const amount = ref<number | "">("");
const notice = ref("");
const dateTime = new Intl.DateTimeFormat("zh-TW", {
  dateStyle: "short",
  timeStyle: "short",
});
// 前往錢包網址的瀏覽紀錄時頁面不會更換，要自己關閉出價視窗。
onBeforeRouteUpdate(() => {
  bidOpen.value = false;
});
const onAuction = artwork.status === "拍賣中";
const offers = onAuction
  ? [
      { id: "offer-1", price: 0.044, term: "3個月後", avatar: "artist03" },
      { id: "offer-2", price: 0.054, term: "1個月後", avatar: "user02" },
      { id: "offer-3", price: 0.044, term: "2週後", avatar: "user03" },
    ]
  : [];
const allOffers = computed(() => [
  ...bids.value.map((bid) => ({
    id: bid.id,
    price: bid.price,
    term: dateTime.format(bid.placedAt),
    avatar: "user01",
  })),
  ...offers,
]);
const highestBid = computed(() =>
  allOffers.value.reduce((highest, bid) =>
    bid.price > highest.price ? bid : highest,
  ),
);
const attributes = artwork.traits
  ? traitGroups.map(({ title, value }) => ({
      name: title,
      value: value(artwork),
    }))
  : [{ name: "刊登狀態", value: artwork.status }];
const info = [
  { name: "擁有者", value: "0xa543x…1283" },
  { name: "代幣ID", value: "#1234" },
  { name: "合約地址", value: "0xa429…a163" },
];
const history = [
  { event: "上架", artist: getArtist("antony-wu")!, time: "14小時前" },
  { event: "出價", artist: getArtist("michael")!, time: "2天前" },
].filter(({ event }) => onAuction || event !== "出價");
// 同系列優先，再補其他作品；七件在桌機與手機都是四個分頁點。
const related = [
  ...new Set([
    ...(artwork.related ?? []),
    ...artworks
      .filter((item) => item.collection === artwork.collection)
      .map(({ id }) => id),
    ...artworks.map(({ id }) => id),
  ]),
]
  .filter((id) => id !== artwork.id)
  .slice(0, 7)
  .map((id) => getArtwork(id)!);

function startBid() {
  notice.value = "";
  if (!wallet.value) {
    void openWallet();
    return;
  }
  amount.value = "";
  bidOpen.value = true;
}

function submitBid() {
  if (typeof amount.value !== "number" || amount.value <= 0) return;
  notice.value = addBid(amount.value)
    ? "已新增示範出價。"
    : "已新增暫時出價，瀏覽器無法儲存。";
  bidOpen.value = false;
}
</script>

<template>
  <div class="site-shell page-space">
    <section class="grid gap-6 lg:grid-cols-2" aria-labelledby="work-title">
      <ArtPicture
        :name="artwork.image"
        :alt="artwork.title"
        priority
        class="aspect-[336/288] w-full object-cover lg:aspect-[636/546]"
        sizes="(min-width: 1024px) 636px, 94vw"
      />
      <div class="panel">
        <div class="work-heading">
          <NuxtLink
            :to="artistPath(artist.id)"
            class="flex shrink-0 items-center gap-2 font-display text-base/4.25 hover:underline lg:order-1"
          >
            <ArtPicture
              :name="artist.image"
              class="size-8 rounded-full object-cover"
              sizes="48px"
            />{{ artist.name }}
          </NuxtLink>
          <h1
            id="work-title"
            class="text-3xl font-bold max-lg:mt-2 xl:text-5xl"
          >
            {{ artwork.title }}
          </h1>
        </div>
        <div class="work-bid">
          <div>
            <p class="text-sm text-muted">
              {{ onAuction ? "最高出價" : "價格" }}
            </p>
            <p
              class="mt-2 flex h-8 items-center gap-2 font-display text-base/4.25"
              aria-live="polite"
            >
              <template v-if="onAuction">
                <ArtPicture
                  :name="highestBid.avatar"
                  class="size-8 rounded-full object-cover"
                  sizes="48px"
                />
                <AppIcon name="arrow-right" />
                {{ formatNumber(highestBid.price) }}Eth
              </template>
              <template v-else>
                <AppIcon name="ethereum" />{{ formatNumber(artwork.price) }}
              </template>
            </p>
          </div>
          <button
            v-if="onAuction"
            class="action h-10.5 w-33"
            type="button"
            @click="startBid"
          >
            出價
          </button>
          <p v-else>{{ artwork.status }}</p>
          <p v-if="notice" class="w-full text-sm" role="status">
            {{ notice }}
          </p>
        </div>
        <div class="work-story">
          <p
            v-for="text in [artwork.description, ...(artwork.story ?? [])]"
            :key="text"
          >
            {{ text }}
          </p>
        </div>
      </div>
    </section>

    <section class="details" aria-label="作品資訊">
      <div class="details-column">
        <AppDisclosure title="屬性" open class="panel attributes">
          <dl class="facts">
            <div v-for="item in attributes" :key="item.name">
              <dt>{{ item.name }}</dt>
              <dd class="text-muted">{{ item.value }}</dd>
            </div>
          </dl>
        </AppDisclosure>
        <AppDisclosure title="基本資訊" open class="panel information">
          <dl class="facts">
            <div v-for="item in info" :key="item.name">
              <dt>{{ item.name }}</dt>
              <dd class="text-muted">{{ item.value }}</dd>
            </div>
          </dl>
        </AppDisclosure>
      </div>
      <div class="details-column">
        <AppDisclosure title="出價" open class="panel offers">
          <p v-if="!onAuction" class="closed">這件作品僅供展示，不開放出價。</p>
          <div v-else class="table-space">
            <table>
              <caption class="sr-only">
                示範出價紀錄
              </caption>
              <thead class="text-sm">
                <tr>
                  <th scope="col">價格</th>
                  <th scope="col">期限</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="offer in allOffers" :key="offer.id">
                  <td>
                    <span
                      class="flex items-center gap-2 font-display text-base/4.25"
                      ><ArtPicture
                        :name="offer.avatar"
                        class="size-8 rounded-full object-cover"
                        sizes="48px"
                      /><AppIcon name="arrow-right" />{{
                        formatNumber(offer.price)
                      }}Eth</span
                    >
                  </td>
                  <td class="text-muted">{{ offer.term }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </AppDisclosure>
        <AppDisclosure title="交易歷史" open class="panel history">
          <div class="table-space">
            <table>
              <caption class="sr-only">
                示範交易歷史
              </caption>
              <thead>
                <tr>
                  <th scope="col">事件</th>
                  <th scope="col">價格</th>
                  <th scope="col">從</th>
                  <th scope="col">時間</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in history" :key="item.event">
                  <td>{{ item.event }}</td>
                  <td>2nb</td>
                  <td>
                    <span class="flex items-center gap-2 font-display"
                      ><ArtPicture
                        :name="item.artist.image"
                        class="size-6 rounded-full object-cover"
                        sizes="32px"
                      /><span class="max-md:sr-only">{{
                        item.artist.name
                      }}</span></span
                    >
                  </td>
                  <td class="text-muted">{{ item.time }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </AppDisclosure>
      </div>
    </section>
    <section v-reveal class="mt-10">
      <SectionRail
        english="Other"
        label="其餘作品"
        :href="
          artwork.collection ? collectionPath(artwork.collection) : '/explore'
        "
      />
      <RelatedCarousel :items="related" />
    </section>

    <AppDialog
      v-if="onAuction"
      :open="bidOpen"
      title="示範出價"
      @close="bidOpen = false"
    >
      <form
        class="flex flex-1 flex-col px-3 py-6 md:px-4"
        @submit.prevent="submitBid"
      >
        <label class="grid gap-2">
          出價金額（ETH）
          <input
            v-model.number="amount"
            class="choice px-3"
            type="number"
            min="0.001"
            max="100000"
            step="0.001"
            required
            autofocus
            aria-describedby="bid-hint"
          />
        </label>
        <p id="bid-hint" class="mt-2 text-sm">
          目前最高出價 {{ formatNumber(highestBid.price) }}
          ETH。示範出價只會存在這個瀏覽器，不會扣款。
        </p>
        <button class="action mt-6 w-full" type="submit">確認示範出價</button>
      </form>
    </AppDialog>
  </div>
</template>

<style scoped>
.work-heading {
  padding: 15px 15px 0;
}
.work-bid {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid;
  padding: 16px 15px 23px;
}
.work-story {
  display: grid;
  gap: 16px;
  padding: 24px 15px 23px;
}
.details {
  display: grid;
  margin-top: 24px;
  gap: 24px;
}
/* 手機版依屬性、出價、基本資訊、交易歷史排列；桌機版左右兩欄各自往下排 */
.details-column {
  display: contents;
}
.information {
  order: 1;
}
.history {
  order: 2;
}
.details :deep(summary) {
  height: 55px;
  padding-inline: 15px;
}
.facts {
  border-top: 1px solid;
  padding: 15px 15px;
}
.facts > div {
  display: flex;
  height: 40px;
  align-items: center;
  justify-content: space-between;
}
.facts > div:not(:last-child) {
  border-bottom: 1px solid var(--color-paper);
}
.table-space {
  border-top: 1px solid;
  padding: 23px 15px 15px;
}
.closed {
  border-top: 1px solid;
  padding: 23px 15px;
}
table {
  width: 100%;
  table-layout: fixed;
  text-align: left;
}
thead {
  height: 36px;
  background: var(--color-paper);
}
th {
  font-weight: 400;
}
tbody tr:not(:last-child) {
  border-bottom: 1px solid var(--color-paper);
}
.offers tbody tr {
  height: 48px;
}
.history tbody tr {
  height: 40px;
}
.history :is(th, td) {
  padding-left: 16px;
}
.history td:nth-child(3) {
  padding-left: 12px;
}
.history th:nth-child(-n + 2) {
  width: 64px;
}
.history th:nth-child(3) {
  width: 55px;
}
@media (max-width: 767px) {
  .offers th {
    text-align: center;
  }
  .offers td:last-child {
    text-align: right;
  }
}
@media (min-width: 768px) {
  .details :deep(summary) {
    height: 71px;
    padding-inline: 23px;
  }
  .facts {
    padding: 15px 23px 23px;
  }
  .table-space,
  .closed {
    padding: 23px;
  }
  .offers :is(th, td) {
    padding-left: 16px;
  }
  .history thead {
    height: 40px;
  }
  .history th:nth-child(-n + 2) {
    width: 80px;
  }
  .history th:nth-child(3) {
    width: 40%;
  }
}
@media (min-width: 1024px) {
  .work-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 15px 39px 0;
  }
  .work-bid {
    padding: 16px 39px 32px;
  }
  .work-story {
    padding: 32px 39px;
  }
  .details {
    align-items: start;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .details-column {
    display: grid;
    gap: 24px;
  }
}
@media (min-width: 1280px) {
  .history th:nth-child(3) {
    width: calc(260 / 588 * 100%);
  }
}
</style>
