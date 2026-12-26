<script setup lang="ts">
defineProps<{ title: string; open?: boolean }>();
</script>

<template>
  <details class="disclosure" :open="open">
    <summary>{{ title }}<AppIcon name="angle-up" /></summary>
    <slot />
  </details>
</template>

<style scoped>
.disclosure {
  interpolate-size: allow-keywords;
}
.disclosure > summary {
  display: flex;
  cursor: pointer;
  list-style: none;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
}
.disclosure > summary::-webkit-details-marker {
  display: none;
}
.disclosure > summary > svg {
  transition: rotate 300ms ease-out;
}
.disclosure:not([open]) > summary > svg {
  rotate: 180deg;
}
.disclosure::details-content {
  height: 0;
  overflow: clip;
  transition:
    height 300ms ease-out,
    content-visibility 300ms allow-discrete;
}
.disclosure[open]::details-content {
  height: auto;
}
</style>
