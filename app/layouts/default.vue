<script setup lang="ts">
const menuOpen = ref(false);

// Safari 點擊按鈕不會移動焦點，補上後視窗關閉時焦點才能回到原本的按鈕。
// 在輸入欄按 Enter 送出也會觸發按鈕的 click，此時 detail 是 0，焦點留在輸入欄。
function focusButton(event: MouseEvent) {
  if (event.detail) (event.target as Element).closest("button")?.focus();
}
</script>

<template>
  <div class="flex min-h-dvh flex-col" @click.capture="focusButton">
    <a href="#main-content" class="skip-link">跳至主要內容</a>
    <SiteHeader v-model:menu-open="menuOpen" />
    <main
      id="main-content"
      tabindex="-1"
      class="flex-1 outline-none"
      :inert="menuOpen"
    >
      <slot />
    </main>
    <SiteFooter :inert="menuOpen" />
    <WalletDialog />
  </div>
</template>
