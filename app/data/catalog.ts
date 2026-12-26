export const artists = [
  {
    id: "antony-wu",
    name: "Antony Wu",
    image: "artist02",
    bio: "喜愛大自然，創作題材常見大山、大水、花草與樹木。",
    address: "0x8da314…37ce",
    stats: ["124", "0.9", "7.4", "19.6"],
  },
  {
    id: "joanne",
    name: "Joanne",
    image: "artist04",
    bio: "從海洋與日常的色彩出發，用流動的線條記錄不斷變化的風景。",
    address: "0x7a3166…6bcd",
    stats: ["82", "0.5", "4.1", "12.3"],
  },
  {
    id: "michael",
    name: "Michael",
    image: "artist01",
    bio: "Michael自小在山林長大，能夠與花草樹木大自然進行靈體溝通，創作題材常見大山、大水、花草與樹木，從日常生活出發，擁有個人獨樹一格的創作風格，作品觸及靈魂深處、探索未知宇宙，透過與大自然的溝通，探討著存在的本質。",
    address: "0x3ya666…88ef",
    stats: ["168", "0.6", "8.8", "23.1"],
  },
  {
    id: "kemus-wu",
    name: "Kemus Wu",
    image: "artist03",
    bio: "以人像與色彩探索觀看的關係，描繪眼睛裡反映出來的世界。",
    address: "0x628ac5…a439",
    stats: ["96", "0.8", "6.1", "15.4"],
  },
  {
    id: "zoe-jiang",
    name: "Zoe Jiang",
    image: "artist05",
    bio: "將日常街景與人物的姿態畫進作品，蒐集散步時遇見的片刻。",
    address: "0x9c83d1…67ab",
    stats: ["76", "0.7", "5.2", "18.2"],
  },
  {
    id: "yui",
    name: "Yui",
    image: "art05",
    bio: "以灰階光影呈現雕像與靜物，留意光線落在輪廓上的變化。",
    address: "0x5be217…90cd",
    stats: null,
  },
  {
    id: "bug-lin",
    name: "Bug Lin",
    image: "art06",
    bio: "喜歡夏天與植物，用俐落的色塊畫下樹葉和陽光。",
    address: "0x41fa8c…e25b",
    stats: null,
  },
  {
    id: "wei-jj",
    name: "Wei JJ",
    image: "art07",
    bio: "把釣到的魚一條一條畫下來，記錄魚鱗的顏色與花紋。",
    address: "0xb7093d…5f14",
    stats: null,
  },
  {
    id: "even-lai",
    name: "Even Lai",
    image: "art08",
    bio: "用水彩畫貓，以鮮明的色彩捕捉每一隻貓的神情。",
    address: "0xe62c50…a8d9",
    stats: null,
  },
] as const;

type ArtistId = (typeof artists)[number]["id"];

interface Collection {
  id: string;
  name: string;
  /** 藝術家頁的系列卡片在設計稿上使用另一個名稱 */
  cardName?: string;
  artist: ArtistId;
  description: string;
  /** 項目、擁有者、底價、總額 */
  stats: [items: string, owners: string, floor: string, volume: string];
  /** 藝術家頁系列卡片展示的作品，最多四件 */
  covers: string[];
}

export const collections: Collection[] = [
  {
    id: "flowers",
    name: "追求者送我的花",
    artist: "michael",
    description:
      "我又沒有特別喜歡花，為什麼不給我現金就好，擺在那也不知道要幹嘛，只好畫起來看有沒有人要買，阿不然如果真的喜歡我，把這些都買回去八。",
    stats: ["1.2 k", "716", "0.6", "800"],
    covers: [
      "flower-letter",
      "dried-petals",
      "broken-pineapple-bread",
      "flowers-from-a-suitor",
    ],
  },
  {
    id: "birds",
    name: "我家外面的鳥",
    cardName: "我家窗前的鳥",
    artist: "michael",
    description:
      "家門前每天都有不同的小鳥，大多數的小鳥都有特殊能力，特殊能力是什麼我就不說了，希望大家能從作品感受到小鳥的快樂。",
    stats: ["6.4 k", "2.5 k", "1.38 k", "2.8 k"],
    covers: ["hurt-bird", "penguin-like", "branches", "bird-gathering"],
  },
  {
    id: "ocean",
    name: "海洋波度",
    artist: "joanne",
    description:
      "海洋的奧秘向我們揭示了深不可測的一面，它的深度一直吸引著我們。",
    stats: ["2.1 k", "1.2 k", "0.5", "1.5 k"],
    covers: ["ocean-wave", "soft-cells"],
  },
  {
    id: "gaze",
    name: "瞳孔:流動的脈絡",
    artist: "kemus-wu",
    description: "眼睛吸引著我們的注意力，眼睛裡有著從另一個世界看我們的世界。",
    stats: ["1.6 k", "866", "0.8", "1.3 k"],
    covers: [
      "flowing-gaze",
      "private-life",
      "tears-like-pearls",
      "eves-scandal",
    ],
  },
  {
    id: "nature",
    name: "夏日風景",
    artist: "antony-wu",
    description: "季節的光線掠過山水與林間，將逐漸改變的自然留在畫布上。",
    stats: ["920", "610", "0.9", "780"],
    covers: ["wild-child", "warm-wind"],
  },
  {
    id: "walk",
    name: "散步遇到的女人",
    artist: "zoe-jiang",
    description: "以色彩與人物姿態記錄散步時遇見的街景。",
    stats: ["830", "422", "0.7", "718"],
    covers: ["woman-on-a-walk", "ten-more-minutes", "garden-bedroom"],
  },
];

export const networks = ["以太坊", "BNB 智能鏈"] as const;
export const statuses = ["僅展示", "拍賣中"] as const;

interface BirdTraits {
  species: string;
  birds: number;
  flowers: boolean;
  color: string;
}

export interface Artwork {
  id: string;
  title: string;
  image: string;
  artist: ArtistId;
  collection?: string;
  description: string;
  /** 作品頁簡介的後續段落 */
  story?: string[];
  price: number;
  network: (typeof networks)[number];
  status: (typeof statuses)[number];
  /** 設計稿的縮圖高度，桌機圖寬 258、手機圖寬 140 */
  cover: [desktop: number, mobile: number];
  traits?: BirdTraits;
  /** 其餘作品優先顯示的項目 */
  related?: string[];
}

type ArtworkSeed = Pick<Artwork, "id" | "title" | "image"> &
  Partial<Artwork> &
  ({ collection: string } | { artist: ArtistId; description: string });

const [ethereum, bnb] = networks;
const [displayOnly, auction] = statuses;

const artworkSeeds: ArtworkSeed[] = [
  {
    id: "flowing-gaze",
    title: "瞳孔:流動的脈絡",
    image: "art01",
    collection: "gaze",
    description:
      "眼睛，總是吸引著我們的注意力，看、被看，也許眼睛裡有著從另一個世界看我們的世界。",
    cover: [174, 93],
  },
  {
    id: "ocean-wave",
    title: "海洋波度",
    image: "art02",
    collection: "ocean",
    description:
      "海洋的奧秘向我們揭示了深不可測的一面，它的深度——反映了我們的恐懼、同時也吸引著我們。",
  },
  {
    id: "woman-on-a-walk",
    title: "散步遇到的女人",
    image: "art04",
    collection: "walk",
    network: bnb,
    cover: [327, 173],
  },
  {
    id: "sculpted-mother",
    title: "爆炸頭的母親",
    image: "art05",
    artist: "yui",
    description: "灰階光影中的人物雕像。",
    status: displayOnly,
    cover: [174, 93],
  },
  {
    id: "summer-days",
    title: "夏天的時候",
    image: "art06",
    artist: "bug-lin",
    description: "一幅以樹葉與夏日色彩為主題的插畫。",
    cover: [327, 173],
  },
  {
    id: "flowers-from-a-suitor",
    title: "追求者送我的花",
    image: "art29",
    collection: "flowers",
    network: bnb,
    cover: [327, 173],
  },
  {
    id: "fish-today",
    title: "今天釣到的魚",
    image: "art07",
    artist: "wei-jj",
    description: "一張描繪不同魚種的圖畫。",
    cover: [327, 173],
  },
  {
    id: "cats-in-life",
    title: "人生中的貓咪們",
    image: "art08",
    artist: "even-lai",
    description: "以鮮明水彩描繪貓咪的神情。",
    status: displayOnly,
    cover: [327, 173],
  },
  {
    id: "private-life",
    title: "區塊戀-他的私生活",
    image: "art09",
    collection: "gaze",
    network: bnb,
  },
  {
    id: "tears-like-pearls",
    title: "不哭不哭眼淚是珍珠",
    image: "art12",
    collection: "gaze",
    cover: [174, 192],
  },
  {
    id: "eves-scandal",
    title: "夏娃的醜聞",
    image: "art10",
    collection: "gaze",
    description: "唯一想擁有的人，唯一不可以擁有的",
    cover: [327, 151],
  },
  {
    id: "ten-more-minutes",
    title: "十分鐘就到",
    image: "art03",
    collection: "walk",
    network: bnb,
    status: displayOnly,
    cover: [254, 99],
  },
  {
    id: "blue-beer-sea",
    title: "藍色啤酒海",
    image: "art02",
    collection: "ocean",
    cover: [254, 93],
  },
  {
    id: "do-i-look-good",
    title: "我這樣有美嗎",
    image: "art04",
    collection: "walk",
    cover: [395, 139],
  },
  {
    id: "nobody-loves-me",
    title: "沒有人愛我",
    image: "art11",
    collection: "gaze",
    network: bnb,
    cover: [169, 173],
  },
  {
    id: "penguin-like",
    title: "這兩隻也太像企鵝了吧",
    image: "art20",
    collection: "birds",
    price: 280,
    network: bnb,
    cover: [254, 139],
    traits: { species: "畫眉鳥", birds: 2, flowers: false, color: "白色" },
  },
  {
    id: "two-birds",
    title: "兩情相悅",
    image: "art21",
    collection: "birds",
    description: "3/14情人節外面剛好有兩隻鳥，也在過情人節。",
    story: [
      "而且其中一隻竟然有梳油頭，不知道是不是有用定型液，他們感情真好，出門還會特別打扮，看著看著不禁思考，我怎麼會變這樣？",
      "好羨慕啊，我也要有這樣兩情相悅的另一半。",
    ],
    cover: [327, 151],
    traits: { species: "青藍金剛鸚鵡", birds: 2, flowers: true, color: "藍色" },
    related: ["bird-gathering", "hurt-bird", "penguin-like", "little-birds"],
  },
  {
    id: "bird-gathering",
    title: "群聚的小鳥們",
    image: "art22",
    collection: "birds",
    price: 420,
    cover: [254, 93],
    traits: { species: "太平鳥", birds: 4, flowers: true, color: "藍色" },
  },
  {
    id: "joy-of-sharing",
    title: "與你分享的快樂勝過獨自擁有",
    image: "art23",
    collection: "birds",
    price: 260,
    cover: [254, 173],
    traits: { species: "虎皮鸚鵡", birds: 2, flowers: true, color: "綠色" },
  },
  {
    id: "metal-bird",
    title: "會唱metal的鳥",
    image: "art24",
    collection: "birds",
    price: 360,
    status: displayOnly,
    cover: [368, 192],
    traits: { species: "虎皮鸚鵡", birds: 1, flowers: true, color: "白色" },
  },
  {
    id: "big-and-small",
    title: "一大一小兩個恰恰好",
    image: "art25",
    collection: "birds",
    price: 340,
    network: bnb,
    cover: [395, 99],
    traits: { species: "虎皮鸚鵡", birds: 2, flowers: true, color: "綠色" },
  },
  {
    id: "window-birds",
    title: "我家窗前的鳥",
    image: "art21",
    collection: "birds",
    cover: [327, 139],
    traits: { species: "青藍金剛鸚鵡", birds: 2, flowers: true, color: "藍色" },
  },
  {
    id: "little-birds",
    title: "群聚囉～小鳥",
    image: "art22",
    collection: "birds",
    price: 390,
    cover: [327, 185],
    traits: { species: "太平鳥", birds: 4, flowers: true, color: "藍色" },
  },
  {
    id: "hurt-bird",
    title: "我真的受傷了",
    image: "art27",
    collection: "birds",
    price: 180,
    status: displayOnly,
    cover: [254, 185],
    traits: { species: "八哥", birds: 1, flowers: false, color: "棕色" },
  },
  {
    id: "branches",
    title: "枝椏上的小鳥",
    image: "art26",
    collection: "birds",
    price: 220,
    network: bnb,
    cover: [254, 139],
    traits: { species: "畫眉鳥", birds: 4, flowers: true, color: "棕色" },
  },
  {
    id: "soft-cells",
    title: "柔美的細胞小將",
    image: "art16",
    collection: "ocean",
    network: bnb,
    status: displayOnly,
    cover: [254, 97],
  },
  {
    id: "wild-child",
    title: "野小孩——叫你不要玩那個",
    image: "art19",
    collection: "nature",
    cover: [334, 173],
  },
  {
    id: "warm-wind",
    title: "每當夏天我吹著溫暖的風",
    image: "art06",
    collection: "nature",
    cover: [340, 160],
  },
  {
    id: "eat-vegetables",
    title: "心如止水——今天吃素",
    image: "art15",
    collection: "flowers",
    network: bnb,
    cover: [326, 174],
  },
  {
    id: "sleeping-in",
    title: "賴床真的很不好",
    image: "art03",
    collection: "walk",
    status: displayOnly,
    cover: [169, 93],
  },
  {
    id: "flower-letter",
    title: "收到的信",
    image: "the-new-york-public-library-vBejyCBXZBY-unsplash",
    collection: "flowers",
    cover: [327, 173],
  },
  {
    id: "dried-petals",
    title: "乾燥的花瓣",
    image: "art30",
    collection: "flowers",
    network: bnb,
    cover: [327, 173],
  },
  {
    id: "broken-pineapple-bread",
    title: "破碎的菠蘿麵包",
    image: "art14",
    collection: "flowers",
    cover: [327, 173],
  },
  {
    id: "garden-bedroom",
    title: "髒兮兮的家",
    image: "art28",
    collection: "walk",
    status: displayOnly,
    cover: [327, 173],
  },
  {
    id: "while-crying",
    title: "哭泣的時候",
    image: "art12",
    collection: "gaze",
    network: bnb,
    cover: [174, 93],
  },
  {
    id: "cell-trooper",
    title: "細胞小將",
    image: "art16",
    collection: "ocean",
    cover: [174, 93],
  },
];

export const artworks: Artwork[] = artworkSeeds.map((seed) => {
  const collection = getCollection(seed.collection ?? "");
  return {
    ...seed,
    artist: seed.artist ?? collection!.artist,
    description: seed.description ?? collection!.description,
    price: seed.price ?? 300,
    network: seed.network ?? ethereum,
    status: seed.status ?? auction,
    cover: seed.cover ?? [254, 139],
  };
});

export function getArtist(id: string) {
  return artists.find((item) => item.id === id);
}

export function getArtwork(id: string) {
  return artworks.find((item) => item.id === id);
}

export function getCollection(id: string) {
  return collections.find((item) => item.id === id);
}

export const artPath = (id: string) => `/artwork/${id}`;
export const collectionPath = (id: string) => `/collection/${id}`;
export const artistPath = (id: string) => `/artist/${id}`;

export const latestIds = [
  "private-life",
  "eves-scandal",
  "blue-beer-sea",
  "nobody-loves-me",
  "tears-like-pearls",
  "ten-more-minutes",
  "do-i-look-good",
  "hurt-bird",
];
export const exploreIds = [
  ...latestIds,
  "wild-child",
  "soft-cells",
  "eat-vegetables",
  "warm-wind",
];

export const leaderIds = [
  "woman-on-a-walk",
  "sculpted-mother",
  "summer-days",
  "flowers-from-a-suitor",
  "fish-today",
  "cats-in-life",
];

export const marketRanking = (
  [
    ["flowers-from-a-suitor", 1774.19, 220.49, -2.43, 2.9],
    ["summer-days", 1524.89, 80.49, -2.43, 90.23],
    ["ocean-wave", 1400.59, -3.92, -13.43, 2.9],
    ["sleeping-in", 1224.88, -9.23, -20.43, 2.9],
    ["flowing-gaze", 1021.09, 83.49, -1.43, 2.9],
    ["while-crying", 921.42, -9.43, 183.49, 2.9],
    ["broken-pineapple-bread", 888.88, 20.49, -0.43, 2.9],
    ["cats-in-life", 770.23, 32.49, 30.23, 2.9],
    ["garden-bedroom", 502.31, 13.49, 50.23, 2.9],
    ["cell-trooper", 420.2, 54.49, -12.43, 2.9],
  ] as const
).map(([id, price, day, week, floor]) => ({
  artwork: getArtwork(id)!,
  price,
  day,
  week,
  floor,
  owners: "32.1K",
  items: "1000",
}));

export const walletProviders = [
  "MetaMask",
  "Coinbase Wallet",
  "WalletConnect",
  "Phantom",
  "Glow",
  "Fortmatic",
];

export function queryText(value: unknown) {
  return typeof value === "string" ? value : "";
}

export function matchesSearch(text: string, search: string) {
  return text.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
}

export const formatNumber = (value: number, minimumFractionDigits = 0) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits,
    maximumFractionDigits: 3,
  });
export const formatPercent = (value: number) =>
  `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
