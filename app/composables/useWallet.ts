import { queryText, walletProviders } from "~/data/catalog";

export function useWallet() {
  const route = useRoute();
  const router = useRouter();
  const wallet = useState<string | null>("demo-wallet", () => null);
  // 錯誤頁一換網址，Nuxt 就會清掉錯誤畫面，所以在那裡只用狀態開關視窗。
  const error = useError();
  const openOnError = useState("wallet-open-on-error", () => false);
  const isWalletOpen = computed(() =>
    error.value ? openOnError.value : queryText(route.query.wallet) === "1",
  );
  // 清掉錯誤時錯誤頁會一起卸載，要同步重設，回到錯誤頁時視窗才不會自己打開。
  watch(error, () => (openOnError.value = false), { flush: "sync" });

  async function openWallet() {
    if (error.value) {
      openOnError.value = true;
      return;
    }
    await router.push({
      query: { ...route.query, wallet: "1" },
      hash: route.hash,
    });
  }

  async function closeWallet() {
    if (error.value) {
      openOnError.value = false;
      return;
    }
    await router.replace({
      query: { ...route.query, wallet: undefined },
      hash: route.hash,
    });
  }

  function connectWallet(provider: string | null) {
    wallet.value = provider;
    try {
      if (provider) sessionStorage.setItem("art-nft-demo-wallet", provider);
      else sessionStorage.removeItem("art-nft-demo-wallet");
    } catch {
      // The demo wallet can still be used until the page is reloaded.
    }
  }

  function restoreWallet() {
    try {
      const saved = sessionStorage.getItem("art-nft-demo-wallet");
      if (saved && walletProviders.includes(saved)) wallet.value = saved;
    } catch {
      // Keep the in-memory wallet when the browser blocks storage.
    }
  }

  return {
    wallet,
    isWalletOpen,
    openWallet,
    closeWallet,
    connectWallet,
    restoreWallet,
  };
}
