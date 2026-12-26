<script setup lang="ts">
import { artPath, formatNumber } from "~/data/catalog";
import type { Artwork } from "~/data/catalog";
import { priceInCurrency, type PriceCurrency } from "~/data/filters";

const props = defineProps<{
  artwork: Artwork;
  priceCurrency?: PriceCurrency;
  /** 覆寫作品本身的縮圖高度 */
  cover?: Artwork["cover"];
}>();

const cover = computed(() => props.cover ?? props.artwork.cover);
</script>

<template>
  <article class="art-tile">
    <NuxtLink
      :to="artPath(artwork.id)"
      class="block"
      :aria-label="`查看作品 ${artwork.title}`"
    >
      <div class="bg-white p-2 md:p-6">
        <div class="relative">
          <ArtPicture
            :name="artwork.image"
            class="art-cover w-full object-cover"
            :style="{
              '--desktop-ratio': 258 / cover[0],
              '--mobile-ratio': 140 / cover[1],
            }"
            sizes="(min-width: 1100px) 258px, (min-width: 768px) 27vw, 40vw"
          />
          <div class="art-hover">
            <div class="art-hover-body">
              <p class="art-hover-text">{{ artwork.description }}</p>
              <p class="flex items-center gap-2 font-display text-base/4.25">
                <AppIcon name="ethereum" />{{ formatNumber(artwork.price) }}
              </p>
              <span class="more mt-auto self-end">MORE</span>
            </div>
          </div>
        </div>
      </div>
      <div class="art-label">
        <h3>{{ artwork.title }}</h3>
        <p v-if="priceCurrency" class="mt-1 font-display">
          {{ formatNumber(priceInCurrency(artwork.price, priceCurrency)) }}
          {{ priceCurrency }}
        </p>
      </div>
    </NuxtLink>
  </article>
</template>

<style scoped>
.art-cover {
  aspect-ratio: var(--mobile-ratio);
}
.art-hover {
  display: none;
}
.art-label {
  min-height: 36px;
  padding: 8px 8px 0;
  font-size: 0.875rem;
  line-height: 20px;
}
@media (min-width: 768px) {
  .art-tile {
    border-bottom: 1px solid;
  }
  .art-cover {
    aspect-ratio: var(--desktop-ratio);
  }
  .art-label {
    padding: 16px 0 15px;
    font-size: 1rem;
    line-height: 24px;
    font-weight: 700;
  }
  .art-hover {
    position: absolute;
    inset: 0;
    display: block;
    container-type: size;
    background: rgb(0 0 0 / 70%);
    color: white;
    opacity: 0;
    transition: opacity 300ms ease-out;
  }
  .art-tile:is(:hover, :focus-within) .art-hover {
    opacity: 1;
  }
  .art-hover-body {
    display: flex;
    height: 100%;
    flex-direction: column;
    gap: 16px;
    padding: 32px;
  }
  .art-hover-body::before {
    position: absolute;
    inset: 16px;
    border: 1px solid;
    content: "";
  }
  .art-hover-text {
    display: -webkit-box;
    overflow: hidden;
    font-weight: 700;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
  }
  @container (max-width: 220px) {
    .art-hover-body {
      gap: 8px;
      padding: 20px;
    }
    .art-hover-body::before {
      inset: 8px;
    }
    .art-hover-body > .more {
      min-width: 0;
    }
  }
  @container (max-height: 240px) {
    .art-hover-body {
      gap: 8px;
    }
    .art-hover-text {
      -webkit-line-clamp: 1;
    }
  }
}
</style>
