<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const content = computed(() =>
  props.error.statusCode === 404
    ? {
        title: "找不到頁面",
        text: "網址可能輸入錯誤，或頁面已經移除。",
      }
    : {
        title: "頁面暫時無法開啟",
        text: "請稍後重新整理，或先回到首頁。",
      },
);
useHead({ title: () => content.value.title });
</script>

<template>
  <NuxtLayout>
    <div class="site-shell page-space">
      <div class="panel mx-auto max-w-[560px] p-10 text-center">
        <p class="font-display text-6xl">{{ error.statusCode }}</p>
        <h1 class="mt-3 text-2xl font-bold">{{ content.title }}</h1>
        <p class="mt-2 text-balance">{{ content.text }}</p>
        <button
          class="more mt-6"
          type="button"
          @click="clearError({ redirect: '/' })"
        >
          返回首頁
        </button>
      </div>
    </div>
  </NuxtLayout>
</template>
