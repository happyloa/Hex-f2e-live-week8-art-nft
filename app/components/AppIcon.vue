<script lang="ts">
// 圖形放在 public/images/icons.svg，這裡記錄設計稿的預設尺寸。
export const iconSizes = {
  "angle-left": [6.4, 11.7],
  "angle-up": [11.4, 6.7],
  "arrow-right": [11.75, 10],
  check: [13.4, 9.4],
  close: [17, 17.5],
  discord: [21, 16],
  ethereum: [9, 16],
  facebook: [8, 16],
  icons: [40, 40],
  menu: [21, 18],
  minus: [10, 1.5],
  "pen-ruler": [38.5, 38.5],
  plus: [10, 10],
  search: [17.5, 17.5],
  sort: [8, 12],
  tags: [42, 39.5],
  twitter: [20, 16],
  wallet: [46, 40],
  website: [16, 16],
} as const;
</script>

<script setup lang="ts">
defineProps<{ name: keyof typeof iconSizes }>();
</script>

<template>
  <svg
    :width="iconSizes[name][0]"
    :height="iconSizes[name][1]"
    class="shrink-0 fill-current"
    aria-hidden="true"
  >
    <use :href="`/images/icons.svg#${name}`" />
  </svg>
</template>
