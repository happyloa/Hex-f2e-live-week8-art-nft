<script setup lang="ts">
import { queryText } from "~/data/catalog";

const menuOpen = defineModel<boolean>("menuOpen", { required: true });
const route = useRoute();
const { wallet, openWallet } = useWallet();
const keyword = ref("");
const searchOpen = ref(false);
const searchInput = ref<HTMLInputElement>();
const searchTrigger = ref<HTMLButtonElement>();
const menuTrigger = ref<HTMLButtonElement>();
const nav = [
  { label: "探索", to: "/explore" },
  { label: "市值", to: "/ranking" },
];

watch(
  () => route.fullPath,
  () => {
    keyword.value = queryText(route.query.q);
    searchOpen.value = false;
    menuOpen.value = false;
  },
  { immediate: true },
);

async function search() {
  const q = keyword.value.trim();
  searchOpen.value = false;
  await navigateTo({ path: "/explore", query: q ? { q } : {} });
}

async function showSearch() {
  menuOpen.value = false;
  searchOpen.value = true;
  await nextTick();
  searchInput.value?.focus();
}

async function closeSearch() {
  searchOpen.value = false;
  await nextTick();
  searchTrigger.value?.focus();
}

function toggleMenu() {
  if (!menuOpen.value) keepScrollbarSpace();
  menuOpen.value = !menuOpen.value;
}

function closeMenu() {
  menuOpen.value = false;
  menuTrigger.value?.focus();
}

// 先把焦點還給選單按鈕，錢包視窗關閉後才有地方可以回去。
function walletFromMenu() {
  closeMenu();
  void openWallet();
}

// Safari 點擊按鈕不會移動焦點，所以在 window 監聽。
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && menuOpen.value) closeMenu();
}
onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));

onBreakpoint(768, () => {
  menuOpen.value = false;
});
</script>

<template>
  <header class="relative z-20 h-[50px] border-b border-ink bg-paper md:h-26">
    <div class="site-shell flex h-full items-center justify-between">
      <form
        v-if="searchOpen"
        class="mobile-search flex h-full w-full items-center md:hidden"
        role="search"
        @submit.prevent="search"
        @keydown.esc="closeSearch"
      >
        <button
          type="button"
          aria-label="關閉搜尋"
          class="grid h-10 w-6 shrink-0 items-center"
          @click="closeSearch"
        >
          <AppIcon name="angle-left" />
        </button>
        <label class="sr-only" for="mobile-search"
          >搜尋作品名稱、藝術家名稱</label
        >
        <input
          id="mobile-search"
          ref="searchInput"
          v-model="keyword"
          class="h-10 min-w-0 flex-1 text-sm outline-none"
          type="search"
          placeholder="搜尋作品名稱、藝術家名稱"
        />
        <button type="submit" aria-label="搜尋" class="mobile-control">
          <AppIcon name="search" />
        </button>
      </form>
      <NuxtLink
        to="/"
        aria-label="ART NFT 首頁"
        class="shrink-0"
        :class="{ 'max-md:hidden': searchOpen }"
        @click="menuOpen = false"
      >
        <img
          src="/images/logo.svg"
          width="190"
          height="40"
          alt="ART NFT"
          class="w-[85px] md:w-[190px]"
        />
      </NuxtLink>
      <div class="hidden h-full items-stretch md:flex">
        <form
          role="search"
          class="flex w-[clamp(220px,30vw,432px)] items-center gap-3 border-l border-ink pr-3 pl-5 lg:pr-10 lg:pl-[47px]"
          @submit.prevent="search"
        >
          <label class="sr-only" for="desktop-search"
            >搜尋作品名稱、藝術家名稱</label
          >
          <input
            id="desktop-search"
            v-model="keyword"
            class="w-full min-w-0 py-2 text-ellipsis"
            type="search"
            placeholder="搜尋作品名稱、藝術家名稱"
          />
          <button
            class="grid size-10 shrink-0 place-items-center transition-colors hover:text-accent"
            type="submit"
            aria-label="搜尋"
          >
            <AppIcon name="search" class="size-[23.4px]" />
          </button>
        </form>
        <nav aria-label="主選單" class="flex">
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="grid w-23 place-items-center border-l border-ink font-bold transition-colors hover:text-accent lg:w-32"
            >{{ item.label }}</NuxtLink
          >
        </nav>
        <button
          class="grid w-13 items-center justify-items-end border-l border-ink transition-colors hover:text-accent lg:w-[75px]"
          :class="{ 'text-accent': wallet }"
          :aria-label="wallet ? '管理錢包' : '連結錢包'"
          type="button"
          @click="openWallet"
        >
          <AppIcon name="wallet" class="h-6 w-[27px]" />
        </button>
      </div>
      <div
        class="flex gap-[5px] md:hidden"
        :class="{ 'max-md:hidden': searchOpen }"
      >
        <button
          ref="searchTrigger"
          class="mobile-control"
          type="button"
          aria-label="開啟搜尋"
          @click="showSearch"
        >
          <AppIcon name="search" />
        </button>
        <button
          ref="menuTrigger"
          class="mobile-control"
          type="button"
          :aria-label="menuOpen ? '關閉選單' : '開啟選單'"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="toggleMenu"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" />
        </button>
      </div>
    </div>
    <Transition name="menu" :duration="300">
      <div
        v-show="menuOpen"
        id="mobile-menu"
        :data-open="menuOpen || undefined"
        class="menu absolute top-full left-0 h-dvh overflow-hidden md:hidden"
      >
        <div class="menu-overlay" aria-hidden="true" @click="closeMenu" />
        <nav
          class="menu-panel relative overflow-y-auto bg-white px-3 pb-6 text-center text-lg"
          aria-label="行動版主選單"
        >
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="block border-ink pt-6 pb-[23px] font-bold not-last-of-type:border-b last-of-type:pb-[25px] hover:text-accent"
            @click="closeMenu"
            >{{ item.label }}</NuxtLink
          >
          <button class="action w-full" type="button" @click="walletFromMenu">
            {{ wallet ? "管理錢包" : "連結錢包" }}
          </button>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.mobile-control {
  display: grid;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  align-items: center;
  justify-items: end;
}
.mobile-search {
  animation: search-enter 300ms ease-out;
}
@keyframes search-enter {
  from {
    opacity: 0;
    translate: 24px 0;
  }
}
.menu {
  right: calc(-1 * var(--scrollbar-gap, 0px));
}
.menu-panel {
  max-height: calc(100dvh - 50px);
}
.menu-overlay {
  position: absolute;
  inset: 0;
  background: rgb(0 0 0 / 65%);
}
.menu-leave-active {
  pointer-events: none;
}
.menu-enter-active .menu-panel,
.menu-leave-active .menu-panel {
  transition: translate 300ms ease-out;
}
.menu-enter-active .menu-overlay,
.menu-leave-active .menu-overlay {
  transition: opacity 300ms ease-out;
}
.menu-enter-from .menu-panel,
.menu-leave-to .menu-panel {
  translate: 0 -100%;
}
.menu-enter-from .menu-overlay,
.menu-leave-to .menu-overlay {
  opacity: 0;
}
</style>
