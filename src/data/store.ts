export const GOVERNORATE_SHIPPING: Record<string, number> = {
  "الغربية": 50,
  "الدقهلية": 65,
  "كفر الشيخ": 65,
  "المنوفية": 70,
  "القاهرة": 75,
  "الجيزة": 75,
  "القليوبية": 75,
  "الشرقية": 75,
  "البحيرة": 75,
  "دمياط": 75,
  "الإسكندرية": 85,
  "بورسعيد": 85,
  "الإسماعيلية": 85,
  "السويس": 85,
  "الفيوم": 90,
  "بني سويف": 90,
  "المنيا": 95,
  "أسيوط": 95,
  "سوهاج": 95,
  "قنا": 95,
  "الأقصر": 95,
  "أسوان": 95,
};

export const STORE_INFO = {
  brandName: "BOX & HM",
  brandHandle: "@box.hm",
  subTaglineAr: "شوزات رجالي بخامات مختارة وتقفيل يفرق من أول خطوة",
  whatsappNumber: "201064445727",
  whatsappDisplay: "01064445727",
  instagramUrl: "https://www.instagram.com/box.hm",
  instagramFollowers: "167K",
  postsCount: "5,697",
  facebookUrl: "https://www.facebook.com/share/1FGx3tLTBM/",
  facebookFollowers: "63K",
  tiktokUrl: "https://www.tiktok.com/@box.hm",
  telegramUrl: "https://t.me/boxhm",
  mapsUrl: "https://maps.apple.com/?ll=30.966802,31.2422",
  promoCode: "BOX10",
  promoDiscountPercent: 10,
  defaultShippingFee: 75,
  freeShippingThreshold: 2500,
  branches: [
    {
      id: "box",
      code: "01",
      nameAr: "فرع BOX — الرئيسي",
      cityAr: "الغربية · سمنود",
      addressAr: "ميدان النحاس، أمام الموقف القديم، خلف مجلس المدينة",
      hoursAr: "يومياً من 1 ظهراً حتى 12 منتصف الليل",
      noteAr: "تشكيلة الكاجوال والسنيكرز الكاملة",
    },
    {
      id: "hm",
      code: "02",
      nameAr: "فرع HM",
      cityAr: "الغربية · سمنود",
      addressAr: "أرض الشحاتية، بجوار مبنى التأمين الصحي",
      hoursAr: "يومياً من 1 ظهراً حتى 12 منتصف الليل",
      noteAr: "أحدث موديلات الرانينج والاستريت وير",
    },
  ],
  governorates: Object.keys(GOVERNORATE_SHIPPING),
} as const;

export function getShippingCost(
  governorate: string,
  afterDiscountSubtotal: number
): number {
  if (afterDiscountSubtotal >= STORE_INFO.freeShippingThreshold) return 0;
  return GOVERNORATE_SHIPPING[governorate] ?? STORE_INFO.defaultShippingFee;
}

export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}
