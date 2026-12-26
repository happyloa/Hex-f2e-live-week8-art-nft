/** 鎖定捲動會收起捲軸，先記下捲軸寬度，讓 main.css 補回空間。 */
export function keepScrollbarSpace() {
  const root = document.documentElement;
  root.style.setProperty(
    "--scrollbar-width",
    `${window.innerWidth - root.clientWidth}px`,
  );
}
