<script setup lang="ts">
defineProps<{ english: string; label: string; href: string }>();
</script>

<template>
  <div class="section-rail">
    <h2 class="flex items-end gap-4">
      <span class="font-display text-3xl/8.5 md:text-5xl/12.5">{{
        english
      }}</span>
      <span class="text-xl font-bold max-md:sr-only">{{ label }}</span>
    </h2>
    <NuxtLink :to="href" class="more more-quiet" :aria-label="`查看${label}`"
      >MORE</NuxtLink
    >
  </div>
</template>

<style scoped>
.section-rail {
  display: flex;
  height: 42px;
  justify-content: space-between;
  border-bottom: 1px solid;
  margin-bottom: 24px;
}
.section-rail > h2 {
  align-self: start;
}
.section-rail > .more {
  align-self: end;
}
@media (min-width: 768px) {
  .section-rail {
    height: 66px;
    margin-bottom: 48px;
  }
}
</style>
