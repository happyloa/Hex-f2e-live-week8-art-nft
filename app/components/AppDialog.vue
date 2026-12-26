<script setup lang="ts">
const props = defineProps<{ open: boolean; title: string }>();
const emit = defineEmits<{ close: [] }>();
const element = ref<HTMLDialogElement>();
let pressedBackdrop = false;
let usedPointer = false;

// Safari 打開和關閉視窗時一律顯示焦點框，用滑鼠或觸控操作時改為不顯示。
function hideFocusRing() {
  const button = document.activeElement;
  if (!usedPointer || !(button instanceof HTMLButtonElement)) return;
  if (!button.matches(":focus-visible")) return;
  button.blur();
  button.focus({ focusVisible: false, preventScroll: true });
}

function sync() {
  if (!element.value) return;
  if (props.open && !element.value.open) {
    keepScrollbarSpace();
    usedPointer = !document.activeElement?.matches(":focus-visible");
    element.value.showModal();
    hideFocusRing();
  }
  if (!props.open && element.value.open) {
    element.value.close();
    hideFocusRing();
  }
}

// 在視窗內按下、拖到背景才放開時不關閉。
function onPointerdown(event: PointerEvent) {
  usedPointer = true;
  pressedBackdrop = event.target === element.value;
}

function closeFromBackdrop() {
  if (pressedBackdrop) emit("close");
}

watch(() => props.open, sync, { flush: "post" });
onMounted(sync);
</script>

<template>
  <!-- 擋下按鍵事件，方向鍵才不會同時切換背景的輪播 -->
  <dialog
    ref="element"
    :aria-label="title"
    class="app-dialog"
    @cancel.prevent="emit('close')"
    @keydown.stop="usedPointer = false"
    @pointerdown="onPointerdown"
    @click.self="closeFromBackdrop"
  >
    <div class="flex min-h-full flex-col">
      <header class="relative h-[61px] shrink-0 border-b border-ink pt-4">
        <h2 class="text-center text-xl">{{ title }}</h2>
        <button
          type="button"
          :aria-label="`關閉${title}`"
          class="dialog-close"
          @click="emit('close')"
        >
          <AppIcon name="close" />
        </button>
      </header>
      <slot />
    </div>
  </dialog>
</template>

<style scoped>
.app-dialog {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  background: white;
  color: var(--color-ink);
  transition:
    opacity 300ms ease-out,
    translate 300ms ease-out,
    overlay 300ms allow-discrete,
    display 300ms allow-discrete;
}
.app-dialog::backdrop {
  background: rgb(0 0 0 / 65%);
  transition:
    opacity 300ms ease-out,
    overlay 300ms allow-discrete,
    display 300ms allow-discrete;
}
.app-dialog:not([open]) {
  translate: 0 100%;
  pointer-events: none;
}
.app-dialog:not([open])::backdrop {
  opacity: 0;
}
@starting-style {
  .app-dialog[open] {
    translate: 0 100%;
  }
  .app-dialog[open]::backdrop {
    opacity: 0;
  }
}
.dialog-close {
  position: absolute;
  inset-block: 0;
  right: 0;
  display: grid;
  width: 48px;
  align-items: center;
  justify-items: end;
  padding-right: 12px;
}
.dialog-close:focus-visible {
  outline-offset: -4px;
}
@media (min-width: 768px) {
  .app-dialog {
    width: 498px;
    height: fit-content;
    max-height: calc(100dvh - 48px);
    margin: auto;
  }
  .app-dialog:not([open]) {
    opacity: 0;
    translate: 0 24px;
  }
  @starting-style {
    .app-dialog[open] {
      opacity: 0;
      translate: 0 24px;
    }
  }
  /* 設計稿桌機版沒有關閉鈕，保留給鍵盤與螢幕閱讀器使用者。 */
  .dialog-close:not(:focus-visible) {
    opacity: 0;
    pointer-events: none;
  }
}
</style>
