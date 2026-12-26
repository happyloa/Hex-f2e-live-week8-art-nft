/** 視窗寬度跨過斷點時執行，用來關閉只在小螢幕出現的選單與視窗。 */
export function onBreakpoint(minWidth: number, callback: () => void) {
  let media: MediaQueryList | undefined;
  onMounted(() => {
    media = window.matchMedia(`(min-width: ${minWidth}px)`);
    media.addEventListener("change", callback);
  });
  onBeforeUnmount(() => media?.removeEventListener("change", callback));
}
