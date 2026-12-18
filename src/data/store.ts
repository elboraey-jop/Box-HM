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
  brandName: "Sprint",
  brandHandle: "@sprint.for.shoes",
  subTaglineAr: "شوزات رجالي بخامات مختارة وتقفيل يفرق من أول خطوة",
  whatsappNumber: "201500070055",
  whatsappDisplay: "01500070055",
  instagramUrl: "https://www.instagram.com/sprint.for.shoes",
  instagramFollowers: "583",
  postsCount: "57",
  facebookUrl: "https://www.facebook.com/share/1ANa1CACNa/?mibextid=wwXIfr",
  facebookFollowers: "745",
  mapsUrl: "https://www.google.com/maps/place/Sprint/@30.9597274,31.244108,20.56z/data=!4m6!3m5!1s0x14f7a3007c0bb51f:0xdc8583f30d15b3b5!8m2!3d30.9597395!4d31.2441717!16s%2Fg%2F11ym7rs7y5?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D",
  promoCode: "SPRINT10",
  promoDiscountPercent: 10,
  defaultShippingFee: 75,
  freeShippingThreshold: 2500,
  branches: [
    {
      id: "sprint",
      code: "01",
      nameAr: "فرع Sprint",
      cityAr: "الغربية · سمنود",
      addressAr: "ميدان النحاس، بجوار قطونيل، خلف مجلس المدينة القديم",
      hoursAr: "يومياً من 1 ظهراً حتى 12 منتصف الليل",
      noteAr: "تشكيلة السنيكرز والاستريت وير الكاملة",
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
