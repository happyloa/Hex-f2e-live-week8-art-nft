<script setup lang="ts">
const menuOpen = ref(false);
</script>

<template>
  <div class="flex min-h-dvh flex-col">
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
