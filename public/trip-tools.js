import { livestockStores, livestockDetails } from "./livestock-catalog.js";

// Verified pilot details extend the existing listing data by stable store ID.
export const additions = [
  ...livestockStores,
  {id:"store-107", name:"ありがとう牧場", region:"十勝", address:"北海道足寄町茂喜登牛", lat:43.3398, lng:143.4749, locationPrecision:"area", storyType:"土地・気候", story:"足寄の放牧酪農家。放牧牛乳のほか、サラダビーフなども紹介しています。", questHook:"放牧の生乳が、隣の工房でチーズになる。", products:["放牧牛乳","サラダビーフ"]},
  {id:"store-108", name:"あべ養鶏場えっぐぷりん JR札幌店", region:"道央", address:"札幌市北区北6条西4丁目 JR札幌駅構内", lat:43.0687, lng:141.3508, locationPrecision:"address", storyType:"土地・気候", story:"下川町の養鶏場が、自社の卵を使ったプリンや温泉水で仕込む燻製卵を販売しています。", questHook:"下川で育った鶏の卵を、札幌駅で味わう。", products:["えっぐぷりん","下川六〇酵素卵","下川六〇燻製卵"]},
  {id:"store-109", name:"茶路めん羊牧場", region:"釧路・根室", address:"北海道白糠郡白糠町茶路基線88-1", lat:42.957, lng:144.078, locationPrecision:"area", storyType:"土地・気候", story:"白糠町の牧場。羊肉を部位ごとに販売し、羊毛や毛皮まで活用しています。", questHook:"羊一頭のさまざまな部位を味わう。", products:["ラム肉"]}
];

export const details = {
  ...livestockDetails,
  "store-028": {
    categories:["milk","meat","processed"], animals:["牛","豚"], place:"喜多牧場直販店 みるとんはうす（紋別市上渚滑）",
    hours:["10:00","16:30"], closedDays:[2], hoursLabel:"10:00〜16:30、火曜定休",
    takeaway:"直販店で購入可", delivery:"公式通販で配送可",
    items:[["手づくりハンバーグ 牛・豚２枚入り各３袋セット","3,988円（通販掲載価格）"]],
    shop:"https://mirutonhouse.stores.jp/", source:"https://kitafarm.com/product/"
  },
  "store-106": {
    categories:["cheese"], maker:"本間 幸雄・ひとみ", place:"公式オンラインショップ・公式サイト掲載の取扱店",
    items:[["幸（さち）","容量・在庫によって異なるため公式通販で確認"]],
    delivery:"公式通販で配送可", shop:"https://shiawasecheese.myshopify.com/",
    source:"https://shiawasecheese.com/", people:"https://shiawasecheese.com/",
    next:{id:"store-107",reason:"この工房は、隣のありがとう牧場の生乳でチーズづくりを始め、今もその生乳を使っています。"}
  },
  "store-107": {
    categories:["milk","meat"], animals:["牛"], maker:"吉川さん", place:"公式サイトの商品・販売案内",
    items:[["放牧牛乳（180ml・800ml）","公式案内で確認"],["サラダビーフ","受付時期・価格は公式案内で確認"]],
    delivery:"季節の商品の配送は公式サイトで確認", shop:"https://arifarm.net/",
    source:"https://arifarm.net/farm/", people:"https://arifarm.net/farm/",
    next:{id:"store-106",reason:"ありがとう牧場の放牧牛乳は、隣のしあわせチーズ工房のチーズの原料になります。"}
  },
  "store-108": {
    categories:["eggs","processed"], animals:["鶏"], place:"あべ養鶏場えっぐぷりん JR札幌駅店",
    hours:["09:00","20:00"], closedDays:[], hoursLabel:"9:00〜20:00、年中無休（公式案内）",
    takeaway:"直営店で持ち帰り可", items:[["えっぐぷりん","450円〜（公式掲載価格、店舗により異なる）"],["下川六〇燻製卵","190円〜（公式掲載価格、店舗により異なる）"]],
    source:"https://abe-youkei.com/stores/"
  },
  "store-109": {
    categories:["meat"], animals:["羊"], onlineOnly:true, place:"公式商品案内・オンライン注文",
    delivery:"牧場から直送可", items:[["ラム肉（部位別）","部位・重量により異なる"]],
    shop:"https://charomen.com/shop/", source:"https://charomen.com/"
  }
};

export const categories = {
  all:"畜産品すべて", milk:"乳・乳製品", cheese:"チーズ", meat:"肉すべて", beef:"牛肉", pork:"豚肉", chicken:"鶏肉", lamb:"羊肉", eggs:"卵", processed:"加工品"
};

export function categoriesFor(store) {
  const detail = details[store.id];
  if (detail) {
    const species = {牛:"beef",豚:"pork",鶏:"chicken",羊:"lamb"};
    const cuts = detail.categories.includes("meat") ? (detail.animals || []).map(animal => species[animal]).filter(Boolean) : [];
    return [...detail.categories, ...cuts];
  }
  const labels = [store.name, ...store.products].join(" ");
  return Object.entries({
    milk:/牛乳|生乳|ミルク|ヨーグルト|ソフトクリーム|アイスクリーム|バター/,
    cheese:/チーズ|フロマージュ/,
    meat:/牛肉|豚肉|羊肉|ラム肉|鶏肉|ジンギスカン|ハンバーグ/,
    beef:/牛肉|和牛|ビーフ/, pork:/豚肉|黒豚|ポーク/, chicken:/鶏肉|地鶏/, lamb:/羊肉|ラム肉|ジンギスカン/,
    eggs:/鶏卵|養鶏|酵素卵|たまご/,
    processed:/ハム|ベーコン|プリン|ソーセージ|ジャーキー|ハンバーグ/
  }).filter(([, pattern]) => pattern.test(labels)).map(([category]) => category);
}

export function scheduledOpen(detail, now = new Date()) {
  if (!detail?.hours) return false;
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const time = jst.toISOString().slice(11, 16);
  return !detail.closedDays.includes(jst.getUTCDay()) && detail.hours[0] <= time && time < detail.hours[1];
}

export function recordEvent(event, storeId, nextStoreId) {
  void fetch("/api/pilot-events", {
    method:"POST", headers:{"Content-Type":"application/json"}, keepalive:true,
    body:JSON.stringify({event,storeId,nextStoreId})
  }).catch(() => {});
}

export function readSharedRoute(url, stores) {
  const ids = new URL(url).searchParams.get("route");
  if (!ids) return [];
  const allowed = new Set(stores.map(store => store.id));
  return [...new Set(ids.split(",").filter(id => allowed.has(id) && !details[id]?.onlineOnly))].slice(0, 12);
}

export function nextStop(store, stores, distance) {
  const link = details[store.id]?.next;
  if (link) {
    const target = stores.find(item => item.id === link.id);
    if (target) return {target, reason:link.reason, verified:true};
  }
  const nearby = stores.filter(item => item.id !== store.id && item.region === store.region && !details[item.id]?.onlineOnly)
    .sort((a,b) => distance(store,a) - distance(store,b))[0];
  if (!nearby) return null;
  return {target:nearby, reason:"同じ地域で近い一軒です。作り手同士のつながりは確認されていません。", verified:false};
}

export function purchaseInfo(store, escape) {
  const info = details[store.id] || {};
  const maker = info.maker || store.story.match(/【作り手】\s*([^【]+)/)?.[1]?.trim();
  const fields = [
    ["作り手",maker],["畜種",info.animals?.join("・")],["購入場所",info.place],["営業時間",info.hoursLabel],
    ["持ち帰り",info.takeaway],["配送",info.delivery]
  ];
  const items = info.items || store.products.map(product => [product,"価格は未確認"]);
  const link = (href, label, attributes = "") => href
    ? `<a ${attributes} href="${escape(href)}" target="_blank" rel="noopener noreferrer">${label}</a>` : "";
  return `<section class="purchase-info" aria-label="購入・訪問情報">
    <h3>購入・訪問情報</h3>
    <dl>${fields.map(([label,value]) => `<div><dt>${label}</dt><dd>${escape(value || "未確認")}</dd></div>`).join("")}</dl>
    ${items.length ? `<ul>${items.map(([name,price]) => `<li>${escape(name)}<small>${escape(price)}</small></li>`).join("")}</ul>` : ""}
    <div class="purchase-links">
      ${link(info.shop, "取り寄せ・購入先", 'data-purchase')}
      ${link(info.directions, "店舗住所を地図で確認")}
      ${link(info.source, "公式情報")}
      ${link(info.people, "作り手の紹介・写真")}
    </div>
    <p>営業時間・価格・在庫は公式の最新案内をご確認ください。</p>
  </section>`;
}

export function sharedRouteUrl(href, route) {
  const url = new URL(href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("route", route.join(","));
  return url.href;
}

export function addressRoutes(stops) {
  const urls = [];
  // Mobile maps support at most three waypoints per link.
  for (let offset = 0; offset < stops.length - 1; offset += 4) {
    const leg = stops.slice(offset, offset + 5);
    const url = new URL("https://www.google.com/maps/dir/");
    url.searchParams.set("api", "1");
    url.searchParams.set("travelmode", "driving");
    url.searchParams.set("origin", leg[0].address);
    url.searchParams.set("destination", leg.at(-1).address);
    if (leg.length > 2) url.searchParams.set("waypoints", leg.slice(1, -1).map(stop => stop.address).join("|"));
    urls.push(url.href);
  }
  return urls;
}
