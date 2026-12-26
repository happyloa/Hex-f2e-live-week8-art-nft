import { networks, queryText, statuses } from "./catalog";
import type { Artwork } from "./catalog";

// Catalog prices are in ETH. The BNB conversion is only for the demo.
export const priceCurrencies = ["ETH", "BNB"] as const;
export type PriceCurrency = (typeof priceCurrencies)[number];
export const demoBnbPerEth = 4;

export function priceInCurrency(price: number, currency: PriceCurrency) {
  return currency === "BNB" ? price * demoBnbPerEth : price;
}

interface FilterGroup {
  key: "network" | "status" | "species" | "birds" | "flowers" | "color";
  title: string;
  options: readonly string[];
  value: (artwork: Artwork) => string | undefined;
}

export const listingGroups: FilterGroup[] = [
  {
    key: "network",
    title: "網路",
    options: networks,
    value: (artwork) => artwork.network,
  },
  {
    key: "status",
    title: "狀態",
    options: statuses,
    value: (artwork) => artwork.status,
  },
];

export const traitGroups: FilterGroup[] = [
  {
    key: "species",
    title: "品種",
    options: ["八哥", "虎皮鸚鵡", "太平鳥", "畫眉鳥"],
    value: ({ traits }) => traits?.species,
  },
  {
    key: "birds",
    title: "鳥的數量",
    options: ["1隻", "2隻", "4隻"],
    value: ({ traits }) => traits && `${traits.birds}隻`,
  },
  {
    key: "flowers",
    title: "是否有花草",
    options: ["是", "否"],
    value: ({ traits }) => traits && (traits.flowers ? "是" : "否"),
  },
  {
    key: "color",
    title: "鳥的顏色",
    options: ["藍色", "棕色", "綠色", "白色"],
    value: ({ traits }) => traits?.color,
  },
];

const groups = [...listingGroups, ...traitGroups];

export type Filters = Record<FilterGroup["key"], string[]> & {
  currency: PriceCurrency;
  min: number | "";
  max: number | "";
};

function price(value: unknown) {
  const text = queryText(value).trim();
  const parsed = Number(text);
  return text && Number.isFinite(parsed) && parsed >= 0 ? parsed : "";
}

// 舊版分享連結的參數值
const legacyValues: Record<string, string> = {
  "1": "1隻",
  "2": "2隻",
  "4": "4隻",
  yes: "是",
  no: "否",
};

export function readFilters(query: Record<string, unknown>): Filters {
  const selected = Object.fromEntries(
    groups.map(({ key, options }) => {
      const values = queryText(query[key])
        .split(",")
        .map((value) => legacyValues[value] ?? value);
      return [key, options.filter((option) => values.includes(option))];
    }),
  ) as Record<FilterGroup["key"], string[]>;
  return {
    ...selected,
    currency: queryText(query.currency) === "BNB" ? "BNB" : "ETH",
    min: price(query.min),
    max: price(query.max),
  };
}

export function filterQuery(filters: Filters) {
  return {
    ...Object.fromEntries(
      groups.map(({ key }) => [key, filters[key].join(",") || undefined]),
    ),
    currency: filters.currency === "ETH" ? undefined : filters.currency,
    min: filters.min === "" ? undefined : String(filters.min),
    max: filters.max === "" ? undefined : String(filters.max),
  };
}

export function priceRangeError({ min, max }: Filters) {
  return min !== "" && max !== "" && min > max
    ? "最低價格需小於或等於最高價格。"
    : "";
}

export function matchesFilters(artwork: Artwork, filters: Filters) {
  const amount = priceInCurrency(artwork.price, filters.currency);
  return (
    groups.every(({ key, value }) => {
      const selected = filters[key];
      return !selected.length || selected.includes(value(artwork) ?? "");
    }) &&
    (filters.min === "" || amount >= filters.min) &&
    (filters.max === "" || amount <= filters.max)
  );
}
