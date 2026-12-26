<script setup lang="ts">
import {
  demoBnbPerEth,
  listingGroups,
  priceCurrencies,
  traitGroups,
} from "~/data/filters";
import type { Filters } from "~/data/filters";

const filters = defineModel<Filters>({ required: true });
defineProps<{ showTraits: boolean; error: string }>();
const id = useId();
</script>

<template>
  <div class="filters">
    <AppDisclosure
      v-for="group in listingGroups"
      :key="group.key"
      :title="group.title"
      open
      class="filter-section"
    >
      <div class="option-list">
        <label v-for="option in group.options" :key="option" class="option">
          {{ option }}
          <input v-model="filters[group.key]" type="checkbox" :value="option" />
        </label>
      </div>
    </AppDisclosure>
    <AppDisclosure title="價格" open class="filter-section">
      <div class="flex items-center gap-2 pt-4">
        <select
          v-model="filters.currency"
          class="choice currency"
          aria-label="價格幣別"
        >
          <option v-for="currency in priceCurrencies" :key="currency">
            {{ currency }}
          </option>
        </select>
        <input
          v-model.number="filters.min"
          class="choice price"
          type="number"
          min="0"
          step="any"
          aria-label="最低價格"
          :aria-describedby="error ? `${id}-error` : undefined"
        />
        <span class="w-[15px] shrink-0" aria-hidden="true">－</span>
        <input
          v-model.number="filters.max"
          class="choice price"
          type="number"
          min="0"
          step="any"
          aria-label="最高價格"
          :aria-describedby="error ? `${id}-error` : undefined"
        />
      </div>
      <p v-if="filters.currency === 'BNB'" class="mt-2 text-sm">
        示範換算 1 ETH = {{ demoBnbPerEth }} BNB
      </p>
      <p
        v-if="error"
        :id="`${id}-error`"
        class="mt-2 text-sm text-error"
        role="alert"
      >
        {{ error }}
      </p>
    </AppDisclosure>
    <div v-if="showTraits" class="filter-section grid gap-6">
      <p class="font-bold text-muted">屬性</p>
      <AppDisclosure
        v-for="(group, index) in traitGroups"
        :key="group.key"
        :title="group.title"
        :open="index === 0 || filters[group.key].length > 0"
      >
        <div class="option-list">
          <label v-for="option in group.options" :key="option" class="option">
            {{ option }}
            <input
              v-model="filters[group.key]"
              type="checkbox"
              :value="option"
            />
          </label>
        </div>
      </AppDisclosure>
    </div>
  </div>
</template>

<style scoped>
.filter-section {
  margin-inline: 12px;
  padding-block: 24px;
}
.filter-section:not(:last-child) {
  border-bottom: 1px solid var(--color-muted);
  padding-bottom: 23px;
}
.option-list {
  display: grid;
  gap: 8px;
  padding-top: 16px;
}
.option {
  display: flex;
  cursor: pointer;
  align-items: center;
  justify-content: space-between;
}
.option input {
  width: 16px;
  height: 16px;
  cursor: pointer;
  appearance: none;
  border: 1px solid;
}
.option input:checked {
  background: var(--color-ink)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='m2 7.3 3.4 3.4L12 4.1' fill='none' stroke='white' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}
.currency,
.price {
  width: 73px;
  min-width: 0;
  padding-inline: 7px;
}
.currency {
  appearance: none;
  background: white
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 7 4'%3E%3Cpath d='m.7.7 2.8 2.7L6.3.7' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    no-repeat right 7px center / 7px;
}
.price {
  appearance: textfield;
}
.price::-webkit-inner-spin-button {
  appearance: none;
}
@media (forced-colors: active) {
  .option input {
    appearance: auto;
  }
}
@media (min-width: 1024px) {
  .filter-section {
    margin-inline: 0;
    padding-inline: 24px;
  }
}
</style>
