export type CategoryType = "sneakers" | "running" | "street" | "luxury";

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  sizeBought: number;
}

export interface SneakerProduct {
  id: string;
  sku: string;
  code: string;
  nameEn: string;
  brand: "Nike" | "Adidas" | "New Balance" | "Asics" | "Dior" | "Vans";
  category: CategoryType;
  categoryAr: string;
  badge: string;
  isNew?: boolean;
  rating: number;
  reviewsCount: number;
  price: number;
  oldPrice: number;
  sizes: number[];
  stockBySize: Record<number, number>;
  colorway: string;
  image: string;
  descriptionAr: string;
  highlights: string[];
  specs: {
    upper: string;
    sole: string;
    box: string;
    finish: string;
  };
  reviews: ProductReview[];
  featured: boolean;
  darkCard: boolean;
  ledgerRow?: boolean;
}

export const SNEAKER_PRODUCTS: SneakerProduct[] = [
  {
    id: "jordan-travis-mocha",
    sku: "SPR-01",
    code: "01",
    nameEn: "AIR JORDAN 1 × TRAVIS MOCHA",
    brand: "Nike",
    category: "street",
    categoryAr: "Streetwear",
    badge: "TOP DROP",
    isNew: true,
    rating: 4.9,
    reviewsCount: 64,
    price: 2150,
    oldPrice: 2650,
    sizes: [41, 42, 43, 44, 45],
    stockBySize: { 41: 4, 42: 2, 43: 6, 44: 3, 45: 1 },
    colorway: "Black / Mocha / Sail",
    image: "/images/jordan-travis-mocha.webp",
    descriptionAr:
      "خامة شمواه ناعمة وتفاصيل السويش المقلوب المميزة، مريح في المشي اليومي وتقفيل خياطة متين.",
    highlights: ["شمواه ناعم عالي الكثافة", "رباطين إضافيين", "بوكس مطبوع", "معاينة قبل الاستلام"],
    specs: {
      upper: "شمواه طبيعي مع نوبوك عالي الكثافة",
      sole: "رابر مقوّى مضاد للانزلاق مع خياطة جانبية",
      box: "بوكس مطبوع + رباطين إضافيين",
      finish: "خياطة مزدوجة نظيفة بدون زوائد",
    },
    reviews: [
      {
        id: "r1",
        author: "أحمد طارق",
        city: "طنطا",
        rating: 5,
        date: "منذ 3 أيام",
        comment: "الشمواه بتاعه تقيل ومظبوط جداً، نفس الصورة بالظبط والمعاينة كانت قدام المندوب.",
        sizeBought: 43,
      },
      {
        id: "r2",
        author: "يوسف محمود",
        city: "القاهرة",
        rating: 5,
        date: "منذ أسبوع",
        comment: "مريح في اللبس وبيجي معاه رباط إضافي والبوكس شيك جداً.",
        sizeBought: 42,
      },
    ],
    featured: true,
    darkCard: true,
    ledgerRow: true,
  },
  {
    id: "adidas-campus-black",
    sku: "SPR-02",
    code: "02",
    nameEn: "ADIDAS CAMPUS 00S BLACK",
    brand: "Adidas",
    category: "street",
    categoryAr: "Streetwear",
    badge: "BEST SELLER",
    isNew: true,
    rating: 4.9,
    reviewsCount: 92,
    price: 1650,
    oldPrice: 2050,
    sizes: [40, 41, 42, 43, 44, 45],
    stockBySize: { 40: 5, 41: 7, 42: 2, 43: 8, 44: 4, 45: 2 },
    colorway: "Core Black / White / Gum",
    image: "/images/adidas-campus-black.webp",
    descriptionAr:
      "أكثر موديل مطلوب للبس الكاجوال والأوفر سايز. لسان مبطن عريض وأربطة سميكة مع نعل عسلية ثابت في اللبس.",
    highlights: ["لسان مبطن عريض", "أربطة سميكة إضافية", "نعل عسلية مرن", "تقفيل ممتاز"],
    specs: {
      upper: "شمواه فاخر مع بطانة داخلية مبطنة",
      sole: "نعل مطاطي مرن عالي التحمل",
      box: "بوكس أديداس + رباط عريض إضافي",
      finish: "تقفيل نظيف وخياطة متينة",
    },
    reviews: [
      {
        id: "r3",
        author: "كريم السيد",
        city: "سمنود",
        rating: 5,
        date: "منذ يومين",
        comment: "أخدته من فرع ميدان النحاس، خامته وتقفيله ممتازين جداً.",
        sizeBought: 42,
      },
      {
        id: "r4",
        author: "محمد عادل",
        city: "المنصورة",
        rating: 5,
        date: "منذ 5 أيام",
        comment: "يليق على كل البناطيل الواسعة والرباط العريض مديله شكل جامد.",
        sizeBought: 44,
      },
    ],
    featured: true,
    darkCard: false,
    ledgerRow: true,
  },
  {
    id: "nike-p6000-silver",
    sku: "SPR-03",
    code: "03",
    nameEn: "NIKE P-6000 METALLIC",
    brand: "Nike",
    category: "running",
    categoryAr: "Running",
    badge: "TOP PICK",
    isNew: true,
    rating: 4.8,
    reviewsCount: 51,
    price: 1790,
    oldPrice: 2200,
    sizes: [41, 42, 43, 44, 45, 46],
    stockBySize: { 41: 3, 42: 5, 43: 2, 44: 4, 45: 3, 46: 2 },
    colorway: "Metallic Silver / Black",
    image: "/images/nike-p6000-silver.webp",
    descriptionAr:
      "خفيف جداً وتهوية ممتازة طوال اليوم. تصميم ميتاليك عصري مع نعل مريح للمشاوير الطويلة والجيم.",
    highlights: ["شبك مسامي فائق التهوية", "نعل فوم مريح", "وزن خفيف جداً", "تصميم ميتاليك"],
    specs: {
      upper: "شبك مسامي مع شرائط ميتاليك",
      sole: "فوم طبي خفيف لامتصاص الصدمات",
      box: "بوكس نايك الكلاسيك",
      finish: "تقفيل حراري نظيف بدون آثار لاصق",
    },
    reviews: [
      {
        id: "r5",
        author: "عمر حسن",
        city: "الإسكندرية",
        rating: 5,
        date: "منذ 4 أيام",
        comment: "خفيف على الرجل بطريقة مش طبيعية، بلبسه في الشغل 10 ساعات ومفيش تعب.",
        sizeBought: 43,
      },
    ],
    featured: true,
    darkCard: false,
    ledgerRow: true,
  },
  {
    id: "nb-9060-white",
    sku: "SPR-04",
    code: "04",
    nameEn: "NEW BALANCE 9060 TRIPLE WHITE",
    brand: "New Balance",
    category: "sneakers",
    categoryAr: "Sneakers",
    badge: "NEW DROP",
    isNew: true,
    rating: 5.0,
    reviewsCount: 78,
    price: 1950,
    oldPrice: 2400,
    sizes: [40, 41, 42, 43, 44, 45],
    stockBySize: { 40: 2, 41: 4, 42: 5, 43: 3, 44: 2, 45: 1 },
    colorway: "Triple White / Cream",
    image: "/images/nb-9060-white.webp",
    descriptionAr:
      "شوز شانكي بفخامة واضحة، نعل مزدوج لراحة استثنائية للقدم، ومناسب للخروجات والكاجوال السمارت.",
    highlights: ["نعل مزدوج مريح", "تاج نيو بالانس", "خياطة متينة", "مريح للوقفة الطويلة"],
    specs: {
      upper: "جلد مع شبك مسامي متعدد الطبقات",
      sole: "نعل مزدوج الكثافة لامتصاص الصدمات",
      box: "بوكس نيو بالانس + تاج العلامة",
      finish: "تقفيل متوازن بوزن مريح",
    },
    reviews: [
      {
        id: "r6",
        author: "إسلام مجدي",
        city: "المحلة الكبرى",
        rating: 5,
        date: "منذ يوم",
        comment: "أفخم شوز أبيض جبته، النعل بتاعه مريح جداً والتفاصيل نضيفة.",
        sizeBought: 44,
      },
    ],
    featured: true,
    darkCard: true,
    ledgerRow: true,
  },
  {
    id: "adidas-samba-cream",
    sku: "SPR-05",
    code: "05",
    nameEn: "ADIDAS SAMBA OG CREAM",
    brand: "Adidas",
    category: "sneakers",
    categoryAr: "Sneakers",
    badge: "DAILY WEAR",
    rating: 4.8,
    reviewsCount: 44,
    price: 1290,
    oldPrice: 1590,
    sizes: [40, 41, 42, 43, 44, 45],
    stockBySize: { 40: 6, 41: 5, 42: 7, 43: 4, 44: 3, 45: 2 },
    colorway: "Sand Cream / White",
    image: "/images/adidas-samba-cream.webp",
    descriptionAr:
      "كلاسيك سليم يليق على كل البناطيل الجينز والكتان. خامة طرية ووزن خفيف جداً بسعر ممتاز.",
    highlights: ["جلد ناعم مرن", "مقدمة شمواه", "سعر ممتاز", "لون كريمي تريندي"],
    specs: {
      upper: "جلد ناعم مع مقدمة شمواه",
      sole: "نعل رابر مسطح مرن ومضاد للتزحلق",
      box: "بوكس أديداس كلاسيك",
      finish: "طباعة ذهبية جانبية وتقفيل نظيف",
    },
    reviews: [
      {
        id: "r7",
        author: "مصطفى نبيل",
        city: "الجيزة",
        rating: 5,
        date: "منذ أسبوعين",
        comment: "ممتاز للجامعة والخروجات اليومية ولونه شيك مع أي طقم.",
        sizeBought: 42,
      },
    ],
    featured: false,
    darkCard: false,
  },
  {
    id: "nike-vomero-5",
    sku: "SPR-06",
    code: "06",
    nameEn: "NIKE ZOOM VOMERO 5",
    brand: "Nike",
    category: "running",
    categoryAr: "Running",
    badge: "ULTRA LIGHT",
    isNew: true,
    rating: 4.9,
    reviewsCount: 39,
    price: 1850,
    oldPrice: 2300,
    sizes: [41, 42, 43, 44, 45],
    stockBySize: { 41: 3, 42: 4, 43: 2, 44: 5, 45: 2 },
    colorway: "White / Metallic Chrome",
    image: "/images/nike-vomero-5.webp",
    descriptionAr:
      "من أريح الشوزات للمشي والوقفة الطويلة. شبك مفتوح للتهوية مع دعامة كعب مرنة.",
    highlights: ["تفاصيل عاكسة للإضاءة", "دعامة كعب مرنة", "تهوية قصوى", "وزن خفيف"],
    specs: {
      upper: "شبك مسامي مع قفص جانبي داعم",
      sole: "فوم مزدوج مرن ومريح",
      box: "بوكس نايك الكامل",
      finish: "تفاصيل عاكسة للإضاءة",
    },
    reviews: [
      {
        id: "r8",
        author: "طارق علاء",
        city: "القاهرة",
        rating: 5,
        date: "منذ 6 أيام",
        comment: "مريح جداً في المشي والريفلكتف بتاعه شكله حلو أوي بالليل.",
        sizeBought: 43,
      },
    ],
    featured: false,
    darkCard: false,
  },
  {
    id: "asics-gel-nyc",
    sku: "SPR-07",
    code: "07",
    nameEn: "ASICS GEL-NYC CREAM",
    brand: "Asics",
    category: "running",
    categoryAr: "Running",
    badge: "TRENDING",
    rating: 4.9,
    reviewsCount: 47,
    price: 1890,
    oldPrice: 2350,
    sizes: [41, 42, 43, 44, 45],
    stockBySize: { 41: 2, 42: 4, 43: 3, 44: 2, 45: 3 },
    colorway: "Cream / Oatmeal / Gum",
    image: "/images/asics-gel-nyc.webp",
    descriptionAr:
      "ألوان ترابية شيك جداً مع نعل جيل مريح لامتصاص كامل للصدمات طوال اليوم.",
    highlights: ["نعل جيل مريح", "خامة شمواه وشبك", "ألوان ترابية راقية", "ممتاز للركض والمشي"],
    specs: {
      upper: "شمواه ناعم مع شبك تهوية واسع",
      sole: "فوم مدمج بكبسولات جيل مرئية",
      box: "بوكس أسيكس المطبوع",
      finish: "تقفيل دقيق في كل الطبقات",
    },
    reviews: [
      {
        id: "r9",
        author: "حسام فتحي",
        city: "الزقازيق",
        rating: 5,
        date: "منذ 4 أيام",
        comment: "أول مرة أجرب أسيكس ومنبهر بالراحة والخامة عندكم.",
        sizeBought: 42,
      },
    ],
    featured: false,
    darkCard: false,
  },
  {
    id: "dior-b22-white",
    sku: "SPR-08",
    code: "08",
    nameEn: "DIOR B22 TECHNICAL WHITE",
    brand: "Dior",
    category: "luxury",
    categoryAr: "Luxury",
    badge: "VIP EDITION",
    isNew: true,
    rating: 5.0,
    reviewsCount: 33,
    price: 2450,
    oldPrice: 3100,
    sizes: [41, 42, 43, 44, 45],
    stockBySize: { 41: 2, 42: 3, 43: 2, 44: 2, 45: 1 },
    colorway: "Optic White / Silver Reflective",
    image: "/images/dior-b22-white.webp",
    descriptionAr:
      "فئة مميزة لمحبي الفخامة. شوز عريض بوزن محكم وخياطة فائقة الدقة مع شرائط ريفلكتف مضيئة.",
    highlights: ["كيس قماش + بوكس فاخر", "شرائط ريفلكتف", "خامة جلد متينة", "وزن متوازن فخم"],
    specs: {
      upper: "جلد معالج مع شبك تقني سميك",
      sole: "نعل منقوش بالعلامة الجانبية",
      box: "بوكس فاخر + كيس قماش للحفظ",
      finish: "خياطة دقيقة وتقفيل متكامل",
    },
    reviews: [
      {
        id: "r10",
        author: "زياد عمرو",
        city: "القاهرة",
        rating: 5,
        date: "منذ 3 أيام",
        comment: "فخم جداً في اللبس، البوكس والكيس القماش كله موجود ومظبوط.",
        sizeBought: 44,
      },
    ],
    featured: false,
    darkCard: false,
  },
  {
    id: "vans-knu-skool",
    sku: "SPR-09",
    code: "09",
    nameEn: "VANS KNU SKOOL BLACK",
    brand: "Vans",
    category: "street",
    categoryAr: "Streetwear",
    badge: "STREET",
    rating: 4.8,
    reviewsCount: 58,
    price: 1190,
    oldPrice: 1490,
    sizes: [40, 41, 42, 43, 44, 45],
    stockBySize: { 40: 4, 41: 6, 42: 5, 43: 7, 44: 3, 45: 2 },
    colorway: "Black / True White",
    image: "/images/vans-knu-skool.webp",
    descriptionAr:
      "تصميم التسعينات العريض بلسان منفوخ وسترايب بارز، مثالي للبناطيل الواسعة والاستخدام اليومي.",
    highlights: ["سترايب بارز ثلاثي الأبعاد", "لسان منفوخ عريض", "نعل مضاد للتزحلق", "خياطة بيضاء متينة"],
    specs: {
      upper: "كانفاس مقوّى مع شمواه أسود",
      sole: "نعل مطاطي مضاد للتزحلق",
      box: "بوكس فانس",
      finish: "خياطة بيضاء بارزة ومتينة",
    },
    reviews: [
      {
        id: "r11",
        author: "علي محمود",
        city: "بنها",
        rating: 5,
        date: "منذ 9 أيام",
        comment: "سعره ممتاز وخامته قوية جداً في المشي.",
        sizeBought: 41,
      },
    ],
    featured: false,
    darkCard: false,
  },
  {
    id: "nb-574-sand",
    sku: "SPR-10",
    code: "10",
    nameEn: "NEW BALANCE 574 SAND",
    brand: "New Balance",
    category: "sneakers",
    categoryAr: "Sneakers",
    badge: "CLASSIC",
    rating: 4.7,
    reviewsCount: 41,
    price: 1250,
    oldPrice: 1550,
    sizes: [40, 41, 42, 43, 44, 45],
    stockBySize: { 40: 5, 41: 4, 42: 6, 43: 5, 44: 3, 45: 2 },
    colorway: "Beige Suede / Gum",
    image: "/images/nb-574-sand.webp",
    descriptionAr:
      "قطعة أساسية في دولاب أي شاب. لون بيج محايد يمشي مع كل ألوان اللبس، مريح وعملي للجامعة والشغل.",
    highlights: ["لون بيج محايد", "نعل مبطن مريح", "شمواه ناعم", "وزن خفيف"],
    specs: {
      upper: "شمواه ناعم مع شبك تهوية كلاسيكي",
      sole: "نعل مبطن مع طرف عسلي",
      box: "بوكس نيو بالانس",
      finish: "تقفيل ممتاز وخفيف الوزن",
    },
    reviews: [
      {
        id: "r12",
        author: "شادي رضا",
        city: "دمياط",
        rating: 5,
        date: "منذ أسبوع",
        comment: "لونه راقي جداً وعملي في كل المشاوير.",
        sizeBought: 43,
      },
    ],
    featured: false,
    darkCard: false,
  },
  {
    id: "nb-530-white",
    sku: "SPR-11",
    code: "11",
    nameEn: "NEW BALANCE 530 PURE WHITE",
    brand: "New Balance",
    category: "running",
    categoryAr: "Running",
    badge: "LIGHTWEIGHT",
    rating: 4.8,
    reviewsCount: 69,
    price: 1350,
    oldPrice: 1650,
    sizes: [40, 41, 42, 43, 44, 45],
    stockBySize: { 40: 4, 41: 6, 42: 8, 43: 5, 44: 4, 45: 3 },
    colorway: "White / Metallic Silver",
    image: "/images/nb-530-white.webp",
    descriptionAr:
      "تهوية كاملة وخفة واضحة في الصيف والحركة الكتير، مع تصميم نظيف يليق بكل الاستايلات.",
    highlights: ["تهوية ممتازة", "وزن خفيف جداً", "نعل مرن", "الأكثر طلباً للصيف"],
    specs: {
      upper: "شبك هوائي مزدوج مع دعامات جلد",
      sole: "نعل مرن ومضاد للصدمات",
      box: "بوكس نيو بالانس",
      finish: "تفاصيل فضية وخياطة متقنة",
    },
    reviews: [
      {
        id: "r13",
        author: "باسم أشرف",
        city: "سمنود",
        rating: 5,
        date: "منذ يومين",
        comment: "ممتاز وخفيف جداً والتعامل في فرع Sprint محترم أوي.",
        sizeBought: 42,
      },
    ],
    featured: false,
    darkCard: false,
  },
  {
    id: "adidas-forum-84",
    sku: "SPR-12",
    code: "12",
    nameEn: "ADIDAS FORUM 84 LOW",
    brand: "Adidas",
    category: "sneakers",
    categoryAr: "Sneakers",
    badge: "LIMITED",
    isNew: true,
    rating: 4.9,
    reviewsCount: 28,
    price: 1750,
    oldPrice: 2150,
    sizes: [41, 42, 43, 44, 45],
    stockBySize: { 41: 2, 42: 3, 43: 2, 44: 2, 45: 1 },
    colorway: "Chalk White / Cream Suede",
    image: "/images/adidas-forum-84.webp",
    descriptionAr:
      "إصدار فينتج بتفاصيل الخيوط المفتوحة واللوجو الذهبي الجانبي. خامة شمواه أوف وايت فخمة جداً.",
    highlights: ["إصدار فينتج مميز", "لوجو ذهبي جانبي", "نعل مخيط بالكامل", "شمواه أوف وايت"],
    specs: {
      upper: "شمواه فاخر مع جلد أملس بلون فينتج",
      sole: "نعل كاب سول مخيط بالكامل",
      box: "بوكس أديداس",
      finish: "طباعة ذهبية وتفاصيل فينتج",
    },
    reviews: [
      {
        id: "r14",
        author: "هشام سمير",
        city: "القاهرة",
        rating: 5,
        date: "منذ 5 أيام",
        comment: "تفاصيله فخمة جداً وشيك مع البناطيل الجينز والبيج.",
        sizeBought: 43,
      },
    ],
    featured: false,
    darkCard: false,
  },
];

export function getProductById(id: string): SneakerProduct | undefined {
  return SNEAKER_PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(
  product: SneakerProduct,
  limit = 4
): SneakerProduct[] {
  const sameCategory = SNEAKER_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.brand === product.brand)
  );
  const others = SNEAKER_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.category !== product.category &&
      p.brand !== product.brand
  );
  return [...sameCategory, ...others].slice(0, limit);
}
