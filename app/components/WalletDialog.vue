<script setup lang="ts">
import { walletProviders } from "~/data/catalog";

const { wallet, isWalletOpen, closeWallet, connectWallet, restoreWallet } =
  useWallet();
const selected = ref("");
const connected = ref(false);

// 只在打開時更新，關閉動畫播放時內容才不會跳動。
function prepare() {
  if (!isWalletOpen.value) return;
  selected.value = wallet.value ?? "";
  connected.value = Boolean(wallet.value);
}

onMounted(() => {
  restoreWallet();
  prepare();
});
watch(isWalletOpen, prepare);

function submit(provider: string | null) {
  connectWallet(provider);
  void closeWallet();
}
</script>

<template>
  <AppDialog
    :open="isWalletOpen"
    :title="connected ? '管理錢包' : '連結你的錢包'"
    class="wallet-dialog"
    @close="closeWallet"
  >
    <form
      class="flex flex-1 flex-col pt-6.5 md:p-4 md:pt-6 md:pb-6"
      @submit.prevent="submit(selected)"
    >
      <fieldset class="grid gap-2 px-3 md:grid-cols-2 md:px-0">
        <legend class="sr-only">選擇錢包</legend>
        <label
          v-for="(provider, index) in walletProviders"
          :key="provider"
          class="provider"
        >
          <!-- Safari 點擊單選鈕不會移動焦點，補上後才能按 Enter 送出 -->
          <input
            v-model="selected"
            class="sr-only"
            type="radio"
            name="wallet"
            :value="provider"
            @click="($event.currentTarget as HTMLInputElement).focus()"
          />
          <img
            :src="`/images/connect0${index + 1}.png`"
            width="16"
            height="16"
            alt=""
          />
          {{ provider }}
          <AppIcon
            v-if="selected === provider"
            name="check"
            class="ml-auto text-accent"
          />
        </label>
      </fieldset>
      <button
        v-if="connected"
        type="button"
        class="mx-auto mt-4 px-4 py-2 text-sm underline"
        @click="submit(null)"
      >
        中斷連結
      </button>
      <button
        class="action mt-auto w-full md:mx-auto md:mt-6 md:w-42"
        type="submit"
        :disabled="!selected"
      >
        {{ connected ? "更換錢包" : "連結錢包" }}
      </button>
    </form>
  </AppDialog>
</template>

<style scoped>
.wallet-dialog :deep(.dialog-close > svg) {
  width: 12px;
  height: 12px;
}
.provider {
  position: relative;
  display: flex;
  height: 48px;
  cursor: pointer;
  align-items: center;
  gap: 16px;
  border: 1px solid;
  padding-inline: 15px;
  font: 400 1rem/1 var(--font-display);
  transition: background-color 300ms ease-out;
}
.provider:hover {
  background: var(--color-paper);
}
.provider:has(:checked) {
  border: 2px solid var(--color-accent);
  padding-inline: 14px;
}
.provider:has(:focus-visible) {
  outline: 2px solid var(--color-ink);
  outline-offset: 2px;
}
</style>
