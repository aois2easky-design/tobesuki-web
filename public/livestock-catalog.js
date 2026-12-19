// Public purchase destinations, verified against the source listed on each record.
// Area coordinates are approximate and are not the verified coordinates of the shop.
const listings = [
  {
    store: {"id":"store-110","name":"ウエムラ牧場｜ウエムラ・ベース","region":"道央","address":"北海道白老郡白老町石山109-20","lat":42.55,"lng":141.35,"locationPrecision":"area","storyType":"土地・気候","story":"白老町で繁殖から肥育まで手がける上村牧場が運営するレストラン。牧場で育てた牛を白老で味わえます。","questHook":"上村和牛のステーキを、作り手の背景からたどる。","products":["上村和牛のステーキ","白老牛ハンバーグ"]},
    details: {"categories":["meat"],"animals":["牛"],"source":"https://wagyu-oukoku.com/base.php","place":"ウエムラ・ベース（北海道白老郡白老町石山109-20）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E7%99%BD%E8%80%81%E9%83%A1%E7%99%BD%E8%80%81%E7%94%BA%E7%9F%B3%E5%B1%B1109-20%20%E3%82%A6%E3%82%A8%E3%83%A0%E3%83%A9%E3%83%BB%E3%83%99%E3%83%BC%E3%82%B9"}
  },
  {
    store: {"id":"store-111","name":"敷島ファーム｜おいしい肉屋さん 白老店","region":"道央","address":"北海道白老郡白老町大町3丁目1-5","lat":42.55,"lng":141.35,"locationPrecision":"area","storyType":"土地・気候","story":"白老に直営牧場を持つ敷島ファームの冷凍肉専門店。白老で育った黒毛和牛の経産牛を使ったブランド肉も扱います。","questHook":"ピリカルージュを、作り手の背景からたどる。","products":["ピリカルージュ"]},
    details: {"categories":["meat","processed"],"animals":["牛"],"source":"https://www.shikishima-farm.jp/news/news-426/","place":"おいしい肉屋さん 白老店（北海道白老郡白老町大町3丁目1-5）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E7%99%BD%E8%80%81%E9%83%A1%E7%99%BD%E8%80%81%E7%94%BA%E5%A4%A7%E7%94%BA3%E4%B8%81%E7%9B%AE1-5%20%E3%81%8A%E3%81%84%E3%81%97%E3%81%84%E8%82%89%E5%B1%8B%E3%81%95%E3%82%93%20%E7%99%BD%E8%80%81%E5%BA%97","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-112","name":"大野ファーム｜COWCOW Village","region":"十勝","address":"北海道河西郡芽室町祥栄北8-23","lat":42.91,"lng":143.05,"locationPrecision":"area","storyType":"土地・気候","story":"芽室で肉牛を育てる大野ファームの直営カフェ。自社牧場で育てた牛を使った料理があります。","questHook":"大野ファーム産牛のハンバーグを、作り手の背景からたどる。","products":["大野ファーム産牛のハンバーグ","ビーフカツ"]},
    details: {"categories":["meat","processed"],"animals":["牛"],"source":"https://oonofarm.jp/cafe/","place":"COWCOW Village（北海道河西郡芽室町祥栄北8-23）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E6%B2%B3%E8%A5%BF%E9%83%A1%E8%8A%BD%E5%AE%A4%E7%94%BA%E7%A5%A5%E6%A0%84%E5%8C%978-23%20COWCOW%20Village"}
  },
  {
    store: {"id":"store-113","name":"トヨニシファーム｜イオン帯広店の取扱売場","region":"十勝","address":"北海道帯広市西4条南20丁目1","lat":42.92,"lng":143.2,"locationPrecision":"area","storyType":"土地・気候","story":"帯広で肉牛を育てるトヨニシファーム。豊西牛はホルスタインの牛肉で、同社が案内するイオン帯広店の精肉売場で取り扱いがあります。","questHook":"豊西牛を、作り手の背景からたどる。","products":["豊西牛"]},
    details: {"categories":["meat"],"animals":["牛"],"source":"https://toyonishifarm.co.jp/tp_detail.php?id=807","place":"イオン帯広店の取扱売場（北海道帯広市西4条南20丁目1）","shop":"https://toyonishi-store.com/","delivery":"送料・配送条件は公式注文先で確認","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E5%B8%AF%E5%BA%83%E5%B8%82%E8%A5%BF4%E6%9D%A1%E5%8D%9720%E4%B8%81%E7%9B%AE1%20%E3%82%A4%E3%82%AA%E3%83%B3%E5%B8%AF%E5%BA%83%E5%BA%97%E3%81%AE%E5%8F%96%E6%89%B1%E5%A3%B2%E5%A0%B4","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-114","name":"浅野農場｜当別直営店","region":"道央","address":"北海道石狩郡当別町対雁42-33","lat":43.22,"lng":141.52,"locationPrecision":"area","storyType":"土地・気候","story":"当別町の浅野農場がスマイルポークを育てています。農場と直営の販売店の所在地が異なり、こちらは一般客が買える直営店です。","questHook":"スマイルポークを、作り手の背景からたどる。","products":["スマイルポーク"]},
    details: {"categories":["meat","processed"],"animals":["豚"],"source":"https://asanofarm.com/store.php","place":"当別直営店（北海道石狩郡当別町対雁42-33）","hours":["10:00","17:00"],"closedDays":[3],"hoursLabel":"10:00〜17:00、水曜定休","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E7%9F%B3%E7%8B%A9%E9%83%A1%E5%BD%93%E5%88%A5%E7%94%BA%E5%AF%BE%E9%9B%8142-33%20%E5%BD%93%E5%88%A5%E7%9B%B4%E5%96%B6%E5%BA%97","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-115","name":"ひこま豚｜森町ファーマーズショップ","region":"道南・ニセコ","address":"北海道茅部郡森町字赤井川139","lat":42.11,"lng":140.57,"locationPrecision":"area","storyType":"土地・気候","story":"森町で道南アグロが育てるひこま豚。直営のファーマーズショップで精肉の対面販売を行っています。","questHook":"ひこま豚の精肉を、作り手の背景からたどる。","products":["ひこま豚の精肉"]},
    details: {"categories":["meat","processed"],"animals":["豚"],"source":"https://www.hikomabuta.com/buy.php","place":"森町ファーマーズショップ（北海道茅部郡森町字赤井川139）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E8%8C%85%E9%83%A8%E9%83%A1%E6%A3%AE%E7%94%BA%E5%AD%97%E8%B5%A4%E4%BA%95%E5%B7%9D139%20%E6%A3%AE%E7%94%BA%E3%83%95%E3%82%A1%E3%83%BC%E3%83%9E%E3%83%BC%E3%82%BA%E3%82%B7%E3%83%A7%E3%83%83%E3%83%97","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-116","name":"ふかがわポーク｜道の駅の農産物直売所","region":"道央","address":"北海道深川市音江町字広里59番7","lat":43.72,"lng":142.05,"locationPrecision":"area","storyType":"土地・気候","story":"深川市の養豚から生まれたふかがわポーク。市が道の駅ライスランドふかがわ内の農産物直売所を取扱先として案内しています。","questHook":"ふかがわポークのハムを、作り手の背景からたどる。","products":["ふかがわポークのハム","ふかがわポークのソーセージ"]},
    details: {"categories":["meat","processed"],"animals":["豚"],"source":"https://www.city.fukagawa.lg.jp/cms/section/nosei/uo2pli000000julr.html","place":"道の駅の農産物直売所（北海道深川市音江町字広里59番7）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E6%B7%B1%E5%B7%9D%E5%B8%82%E9%9F%B3%E6%B1%9F%E7%94%BA%E5%AD%97%E5%BA%83%E9%87%8C59%E7%95%AA7%20%E9%81%93%E3%81%AE%E9%A7%85%E3%81%AE%E8%BE%B2%E7%94%A3%E7%89%A9%E7%9B%B4%E5%A3%B2%E6%89%80","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-117","name":"びらとり黒豚｜Aコープびらとり店","region":"道央","address":"北海道沙流郡平取町本町40番地1","lat":42.59,"lng":142.13,"locationPrecision":"area","storyType":"土地・気候","story":"JAびらとりが平取の養豚と黒豚を紹介し、地元のAコープを販売先として案内しています。","questHook":"びらとり黒豚を、作り手の背景からたどる。","products":["びらとり黒豚"]},
    details: {"categories":["meat"],"animals":["豚"],"source":"https://nishipa.or.jp/agri06/","place":"Aコープびらとり店（北海道沙流郡平取町本町40番地1）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E6%B2%99%E6%B5%81%E9%83%A1%E5%B9%B3%E5%8F%96%E7%94%BA%E6%9C%AC%E7%94%BA40%E7%95%AA%E5%9C%B01%20A%E3%82%B3%E3%83%BC%E3%83%97%E3%81%B3%E3%82%89%E3%81%A8%E3%82%8A%E5%BA%97","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-118","name":"太田ファーム｜江別直売所","region":"道央","address":"北海道江別市角山189","lat":43.1,"lng":141.54,"locationPrecision":"area","storyType":"土地・気候","story":"江別市で養鶏を営む太田ファームの直売所。卵に加え、親鶏を使ったつくね串も取り扱っています。","questHook":"ファフィ卵を、作り手の背景からたどる。","products":["ファフィ卵","キチン卵","くんせい玉子","親鶏のつくね串"]},
    details: {"categories":["eggs","processed"],"animals":["鶏"],"source":"https://www.city.ebetsu.hokkaido.jp/site/agri/7279.html","place":"江別直売所（北海道江別市角山189）","shop":"https://ohtafarm-tamago.shop/","delivery":"送料・配送条件は公式注文先で確認","hoursLabel":"8:00〜17:00、自動販売機は24時間（江別市案内）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E6%B1%9F%E5%88%A5%E5%B8%82%E8%A7%92%E5%B1%B1189%20%E6%B1%9F%E5%88%A5%E7%9B%B4%E5%A3%B2%E6%89%80","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-119","name":"白老たまごの里 マザーズ｜本店","region":"道央","address":"北海道白老郡白老町字社台289番地1","lat":42.55,"lng":141.35,"locationPrecision":"area","storyType":"土地・気候","story":"北海道種鶏農場のグループが、白老のマザーズで卵を販売。公式のお知らせで販売状況を確認できます。","questHook":"たまごを、作り手の背景からたどる。","products":["たまご","卵を使った菓子"]},
    details: {"categories":["eggs","processed"],"animals":["鶏"],"source":"https://www.mothers-egg.com/","place":"本店（北海道白老郡白老町字社台289番地1）","hours":["10:00","17:00"],"closedDays":[2],"hoursLabel":"10:00〜17:00、火曜定休","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E7%99%BD%E8%80%81%E9%83%A1%E7%99%BD%E8%80%81%E7%94%BA%E5%AD%97%E7%A4%BE%E5%8F%B0289%E7%95%AA%E5%9C%B01%20%E6%9C%AC%E5%BA%97","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-120","name":"十勝・新得地鶏｜上田精肉店","region":"十勝","address":"北海道上川郡新得町1条南2丁目6","lat":43.08,"lng":142.84,"locationPrecision":"area","storyType":"土地・気候","story":"新得町で飼育する地鶏。十勝・新得地鶏本舗が、町内の上田精肉店を取扱先に掲載しています。","questHook":"新得地鶏を、作り手の背景からたどる。","products":["新得地鶏"]},
    details: {"categories":["meat"],"animals":["鶏"],"source":"https://shintokuzidori.jimdofree.com/%E5%8F%96%E6%89%B1%E5%BA%97%E7%B4%B9%E4%BB%8B/","place":"上田精肉店（北海道上川郡新得町1条南2丁目6）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E4%B8%8A%E5%B7%9D%E9%83%A1%E6%96%B0%E5%BE%97%E7%94%BA1%E6%9D%A1%E5%8D%972%E4%B8%81%E7%9B%AE6%20%E4%B8%8A%E7%94%B0%E7%B2%BE%E8%82%89%E5%BA%97","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-121","name":"中札内若どり｜田舎どり から揚げ屋","region":"十勝","address":"北海道河西郡中札内村大通南7丁目14","lat":42.7,"lng":143.13,"locationPrecision":"area","storyType":"土地・気候","story":"直営農場を持つ中札内若どりが公式に案内する販売店。生産や加工を行う施設とは別の、消費者向けの店舗です。","questHook":"田舎どりのから揚げを、作り手の背景からたどる。","products":["田舎どりのから揚げ"]},
    details: {"categories":["meat","processed"],"animals":["鶏"],"source":"https://www.inaka-dori.com/company/","place":"田舎どり から揚げ屋（北海道河西郡中札内村大通南7丁目14）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E6%B2%B3%E8%A5%BF%E9%83%A1%E4%B8%AD%E6%9C%AD%E5%86%85%E6%9D%91%E5%A4%A7%E9%80%9A%E5%8D%977%E4%B8%81%E7%9B%AE14%20%E7%94%B0%E8%88%8E%E3%81%A9%E3%82%8A%20%E3%81%8B%E3%82%89%E6%8F%9A%E3%81%92%E5%B1%8B","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
  {
    store: {"id":"store-122","name":"ペコラファーム｜士別成吉思汗 本店","region":"道北・オホーツク","address":"北海道士別市大通東21丁目473-103","lat":44.18,"lng":142.4,"locationPrecision":"area","storyType":"土地・気候","story":"士別でサフォーク羊を育てるペコラファームの直営店。自社牧場の羊肉を手切りで提供しています。","questHook":"士別産サフォークのジンギスカンを、作り手の背景からたどる。","products":["士別産サフォークのジンギスカン"]},
    details: {"categories":["meat"],"animals":["羊"],"source":"https://pecora-farm.com/restaurant/","place":"士別成吉思汗 本店（北海道士別市大通東21丁目473-103）","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E5%A3%AB%E5%88%A5%E5%B8%82%E5%A4%A7%E9%80%9A%E6%9D%B121%E4%B8%81%E7%9B%AE473-103%20%E5%A3%AB%E5%88%A5%E6%88%90%E5%90%89%E6%80%9D%E6%B1%97%20%E6%9C%AC%E5%BA%97"}
  },
  {
    store: {"id":"store-123","name":"士別三協牧場｜士別バーベキュー","region":"道央","address":"北海道札幌市中央区南3条西7丁目7 アーケード","lat":43.055,"lng":141.347,"locationPrecision":"area","storyType":"土地・気候","story":"士別市に自社牧場を持つ士別三協牧場。札幌の飲食店と公式通販で羊肉を提供しています。","questHook":"サフォーク羊肉を、作り手の背景からたどる。","products":["サフォーク羊肉"]},
    details: {"categories":["meat"],"animals":["羊"],"source":"https://www.shibetsu-sankyo.co.jp/eat/","place":"士別バーベキュー（北海道札幌市中央区南3条西7丁目7 アーケード）","shop":"https://shibetsubbq.base.shop/","delivery":"送料・配送条件は公式注文先で確認","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E6%9C%AD%E5%B9%8C%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8D%973%E6%9D%A1%E8%A5%BF7%E4%B8%81%E7%9B%AE7%20%E3%82%A2%E3%83%BC%E3%82%B1%E3%83%BC%E3%83%89%20%E5%A3%AB%E5%88%A5%E3%83%90%E3%83%BC%E3%83%99%E3%82%AD%E3%83%A5%E3%83%BC"}
  },
  {
    store: {"id":"store-124","name":"石田めん羊牧場｜公式注文","region":"十勝","address":"北海道足寄町（生産地・店舗なし）","lat":43.24,"lng":143.55,"locationPrecision":"area","storyType":"土地・気候","story":"足寄町のめん羊牧場。羊のミルクを使ったチーズは、同じ足寄町のしあわせチーズ工房に製造を依頼しています。","questHook":"羊肉を、作り手の背景からたどる。","products":["羊肉","羊乳のチーズ"]},
    details: {"categories":["meat","cheese"],"animals":["羊"],"source":"https://www.ishida-sheep-farm.com/","place":"公式サイトから注文（牧場は店舗ではありません）","shop":"https://www.ishida-sheep-farm.com/","delivery":"送料・配送条件は公式注文先で確認","onlineOnly":true,"next":{"id":"store-106","reason":"石田めん羊牧場の羊乳チーズの製造を、足寄町のしあわせチーズ工房が担っています。"}}
  },
  {
    store: {"id":"store-125","name":"キサラファーム｜十勝千年の森売店","region":"十勝","address":"北海道上川郡清水町羽帯南10線 十勝千年の森","lat":43.01,"lng":142.88,"locationPrecision":"area","storyType":"土地・気候","story":"清水町でヤギを飼育し、その乳を加工するキサラファーム。チーズは十勝千年の森の売店と公式通販で案内されています。","questHook":"ヤギのミルクを使ったチーズを、作り手の背景からたどる。","products":["ヤギのミルクを使ったチーズ"]},
    details: {"categories":["milk","cheese"],"animals":["ヤギ"],"source":"https://www.tmf.jp/shopping.php","place":"十勝千年の森売店（北海道上川郡清水町羽帯南10線 十勝千年の森）","shop":"https://tmfc.official.ec/","delivery":"送料・配送条件は公式注文先で確認","directions":"https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E4%B8%8A%E5%B7%9D%E9%83%A1%E6%B8%85%E6%B0%B4%E7%94%BA%E7%BE%BD%E5%B8%AF%E5%8D%9710%E7%B7%9A%20%E5%8D%81%E5%8B%9D%E5%8D%83%E5%B9%B4%E3%81%AE%E6%A3%AE%20%E5%8D%81%E5%8B%9D%E5%8D%83%E5%B9%B4%E3%81%AE%E6%A3%AE%E5%A3%B2%E5%BA%97","takeaway":"販売所で購入可（在庫は公式案内で確認）"}
  },
];

export const livestockStores = listings.map(({ store }) => store);
export const livestockDetails = Object.fromEntries(listings.map(({ store, details }) => [store.id, details]));
