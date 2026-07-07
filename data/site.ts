export const siteInfo = {
  name: "わがままきまま",
  title: "石垣島 深夜居酒屋 わがままきまま｜深夜6時営業・石垣牛・海鮮",
  description:
    "石垣島で朝6時まで営業。石垣牛、海鮮、沖縄料理を楽しめる居酒屋「わがままきまま」。観光帰りや2軒目利用にもおすすめ。",
  // 本番ドメイン確定時にここを差し替えると metadata / JSON-LD / sitemap / robots に反映されます。
  siteUrl: "https://wagamama-kimama.example.com",
  // OGP・構造化データ用画像（1200x630想定）。本番用画像に差し替え可能。
  ogImage:
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&h=630&q=80",
  address: "沖縄県石垣市 字石垣42 守下ビル2階",
  addressParts: {
    streetAddress: "字石垣42 守下ビル2階",
    addressLocality: "石垣市",
    addressRegion: "沖縄県",
    addressCountry: "JP",
  },
  hours: "18:00〜翌6:00",
  openingHours: { opens: "18:00", closes: "06:00" },
  priceRange: "¥¥",
  servesCuisine: ["沖縄料理", "石垣牛", "海鮮", "居酒屋"],
  phone: "09000000000",
  reservationUrl: "#reservation",
  mapUrl:
    "https://www.google.com/maps?q=%E6%B2%96%E7%B8%84%E7%9C%8C%E7%9F%B3%E5%9E%A3%E5%B8%82%20%E5%AD%97%E7%9F%B3%E5%9E%A342%20%E5%AE%88%E4%B8%8B%E3%83%93%E3%83%AB2%E9%9A%8E&output=embed",
};

// 予約・SNSリンクは運用時にここだけ差し替えれば全CTAへ反映されます。
export const reservationLinks = {
  phone: "tel:09000000000",
  tabelog: "#",
  hotpepper: "#",
  instagram: "#",
};

export const heroSlides = [
  {
    src: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1800&q=80",
    altKey: "hero.slideAlts.sashimi",
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1800&q=80",
    altKey: "hero.slideAlts.beef",
  },
  {
    src: "https://images.unsplash.com/photo-1567696911980-2eed69a46042?auto=format&fit=crop&w=1800&q=80",
    altKey: "hero.slideAlts.beer",
  },
];

export const features = [
  {
    icon: "朝",
    titleKey: "features.items.0.title",
    descriptionKey: "features.items.0.description",
  },
  {
    icon: "島",
    titleKey: "features.items.1.title",
    descriptionKey: "features.items.1.description",
  },
  {
    icon: "笑",
    titleKey: "features.items.2.title",
    descriptionKey: "features.items.2.description",
  },
  {
    icon: "宴",
    titleKey: "features.items.3.title",
    descriptionKey: "features.items.3.description",
  },
];

export const menuItems = [
  {
    nameKey: "menu.items.0.name",
    labelKey: "menu.items.0.label",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    nameKey: "menu.items.1.name",
    labelKey: "menu.items.1.label",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
  },
  {
    nameKey: "menu.items.2.name",
    labelKey: "menu.items.2.label",
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=1200&q=80",
  },
  {
    nameKey: "menu.items.3.name",
    labelKey: "menu.items.3.label",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1200&q=80",
  },
  {
    nameKey: "menu.items.4.name",
    labelKey: "menu.items.4.label",
    image: "https://images.unsplash.com/photo-1562967916-eb82221dfb36?auto=format&fit=crop&w=1200&q=80",
  },
];

export const galleryItems = [
  {
    labelKey: "gallery.items.0",
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    labelKey: "gallery.items.1",
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    labelKey: "gallery.items.2",
    src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80",
  },
  {
    labelKey: "gallery.items.3",
    src: "https://images.unsplash.com/photo-1508253730651-e5ace80a7025?auto=format&fit=crop&w=1200&q=80",
  },
  {
    labelKey: "gallery.items.4",
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
  },
];

export const travelGuideItems = [
  { icon: "2nd", titleKey: "travelGuide.items.0.title", descriptionKey: "travelGuide.items.0.description" },
  { icon: "6AM", titleKey: "travelGuide.items.1.title", descriptionKey: "travelGuide.items.1.description" },
  { icon: "島", titleKey: "travelGuide.items.2.title", descriptionKey: "travelGuide.items.2.description" },
  { icon: "Hi", titleKey: "travelGuide.items.3.title", descriptionKey: "travelGuide.items.3.description" },
];

export const faqItems = [
  { questionKey: "faq.items.0.question", answerKey: "faq.items.0.answer" },
  { questionKey: "faq.items.1.question", answerKey: "faq.items.1.answer" },
  { questionKey: "faq.items.2.question", answerKey: "faq.items.2.answer" },
  { questionKey: "faq.items.3.question", answerKey: "faq.items.3.answer" },
];
