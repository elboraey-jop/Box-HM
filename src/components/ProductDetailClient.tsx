"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Heart,
  Minus,
  Plus,
  Ruler,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  getRelatedProducts,
  type ProductReview,
  type SneakerProduct,
} from "@/data/products";
import { formatNumber, STORE_INFO } from "@/data/store";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

const SIZE_CHART = [
  { eu: 40, cm: "25.0 cm" },
  { eu: 41, cm: "26.0 cm" },
  { eu: 42, cm: "26.5 cm" },
  { eu: 43, cm: "27.5 cm" },
  { eu: 44, cm: "28.0 cm" },
  { eu: 45, cm: "29.0 cm" },
  { eu: 46, cm: "30.0 cm" },
];

export function ProductDetailClient({ product }: { product: SneakerProduct }) {
  const router = useRouter();
  const { addToCart, isWishlisted, toggleWishlist, setCartOpen, showToast } =
    useStore();

  const [selectedSize, setSelectedSize] = useState<number>(
    product.sizes.includes(42) ? 42 : product.sizes[0] ?? 42
  );
  const [qty, setQty] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeTab, setActiveTab] = useState<"specs" | "shipping" | "reviews">(
    "specs"
  );

  const [reviews, setReviews] = useState<ProductReview[]>(product.reviews);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const liked = isWishlisted(product.id);
  const stockLeft = product.stockBySize[selectedSize] ?? 3;
  const discountPct = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );
  const related = getRelatedProducts(product, 4);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("تم نسخ رابط الشوز للمشاركة");
    } catch {
      showToast("انسخ الرابط من شريط العنوان");
    }
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, qty);
    setCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, qty);
    router.push("/checkout");
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    setReviews((prev) => [
      {
        id: `demo-${Date.now()}`,
        author: reviewAuthor.trim(),
        city: "مصر",
        rating: reviewRating,
        date: "الآن",
        comment: reviewComment.trim(),
        sizeBought: selectedSize,
      },
      ...prev,
    ]);
    setReviewAuthor("");
    setReviewComment("");
    showToast("شكراً ليك! تم نشر تقييمك");
  };

  return (
    <div className="py-3 sm:py-8 pb-40 md:pb-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        {/* Compact Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[var(--muted)] mb-3 sm:mb-5 overflow-x-auto no-scrollbar whitespace-nowrap">
          <Link href="/" className="hover:text-[var(--ink)] shrink-0">
            الرئيسية
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[var(--ink)] shrink-0">
            المتجر
          </Link>
          <span>/</span>
          <Link
            href={`/shop?brand=${encodeURIComponent(product.brand)}`}
            className="hover:text-[var(--ink)] shrink-0"
          >
            {product.brand}
          </Link>
          <span>/</span>
          <span dir="ltr" className="text-[var(--ink)] truncate">
            {product.nameEn}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10">
          {/* Clean High-Impact Sneaker Image Stage */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-square bg-[var(--paper-alt)] border-2 border-[var(--ink)] overflow-hidden shadow-[4px_4px_0px_var(--ink)] sm:shadow-[5px_5px_0px_var(--ink)]">
              {/* Top-Right Badges */}
              <div
                className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5"
                dir="ltr"
              >
                <span className="px-2 py-0.5 bg-[var(--accent)] text-[var(--paper)] font-num text-[10px] sm:text-xs font-bold">
                  {product.badge}
                </span>
                {discountPct > 0 && (
                  <span className="px-2 py-0.5 bg-[var(--ink)] text-[var(--paper)] font-num text-[10px] sm:text-xs font-bold">
                    -{discountPct}%
                  </span>
                )}
              </div>

              {/* Top-Left Quick Actions (Wishlist & Share) */}
              <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="المفضلة"
                  className={`w-9 h-9 border border-[var(--ink)] flex items-center justify-center transition-colors cursor-pointer ${
                    liked
                      ? "bg-[var(--accent)] text-[var(--paper)]"
                      : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="مشاركة"
                  className="w-9 h-9 border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom-Left Subtle Zoom Toggle */}
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "تصغير الصورة" : "تكبير الصورة"}
                className="absolute bottom-2.5 left-2.5 z-10 w-9 h-9 bg-[var(--paper)] border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] flex items-center justify-center transition-colors cursor-pointer"
              >
                {zoomed ? (
                  <ZoomOut className="w-4 h-4" />
                ) : (
                  <ZoomIn className="w-4 h-4" />
                )}
              </button>

              {/* Tappable Shoe Image */}
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="relative w-full h-full block cursor-zoom-in"
                aria-label="اضغط لتكبير أو تصغير الصورة"
              >
                <Image
                  src={product.image}
                  alt={product.nameEn}
                  fill
                  priority
                  sizes="(max-width: 1024px) 95vw, 48vw"
                  className={`object-contain p-0 mix-blend-multiply transition-transform duration-300 ${
                    zoomed ? "scale-[1.65]" : "scale-[1.32]"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Mobile-First Purchase Panel */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            {/* Balanced Product Header */}
            <div className="text-center lg:text-right border-b-[1.5px] border-[var(--ink)]/20 pb-3.5 sm:pb-4 space-y-1.5">
              {/* Line 1: Brand • Category • Rating */}
              <div
                className="flex items-center justify-center lg:justify-start gap-2 font-num text-[11px] sm:text-xs font-bold uppercase tracking-wider"
                dir="ltr"
              >
                <span className="text-[var(--accent)]">{product.brand}</span>
                <span className="text-[var(--muted)]">•</span>
                <span className="text-[var(--muted)]">{product.categoryAr}</span>
                <span className="text-[var(--muted)]">•</span>
                <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                  <Star className="w-3.5 h-3.5 fill-[var(--accent)] text-[var(--accent)]" />
                  {product.rating.toFixed(1)} ({reviews.length})
                </span>
              </div>

              {/* Line 2: Bold Product Name */}
              <h1
                dir="ltr"
                className="font-display text-[1.85rem] sm:text-4xl lg:text-5xl text-[var(--ink)] text-center lg:text-left leading-[0.98]"
              >
                {product.nameEn}
              </h1>

              {/* Line 3: Single Clean Price Row */}
              <div
                className="pt-1 flex items-baseline justify-center lg:justify-start gap-2.5 flex-wrap"
                dir="ltr"
              >
                <span className="font-num text-2xl sm:text-3xl font-bold text-[var(--accent)]">
                  {formatNumber(product.price)} EGP
                </span>
                <span className="font-num text-sm line-through text-[var(--muted)]">
                  {formatNumber(product.oldPrice)} EGP
                </span>
                <span className="px-2 py-0.5 bg-[var(--ink)] text-[var(--paper)] font-num text-[10px] font-bold">
                  SAVE {formatNumber(product.oldPrice - product.price)} EGP
                </span>
              </div>
            </div>

            {/* Size Picker FIRST (Immediately above description on Mobile) */}
            <div className="border-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] p-3.5 sm:p-4">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-black">
                    المقاس:{" "}
                    <span dir="ltr" className="font-num text-[var(--accent)]">
                      EU {selectedSize}
                    </span>
                  </span>
                  <span
                    className={`text-[10px] sm:text-[11px] font-bold px-2 py-0.5 ${
                      stockLeft <= 2
                        ? "bg-[var(--accent)] text-[var(--paper)]"
                        : "bg-[var(--ink)]/10 text-[var(--ink)]"
                    }`}
                  >
                    {stockLeft <= 2 ? (
                      <>
                        متبقي{" "}
                        <span dir="ltr" className="font-num">
                          {stockLeft}
                        </span>{" "}
                        فقط
                      </>
                    ) : (
                      <>
                        متوفر (
                        <span dir="ltr" className="font-num">
                          {stockLeft}
                        </span>
                        )
                      </>
                    )}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowSizeGuide((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>دليل المقاسات</span>
                </button>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2" dir="ltr">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 font-num text-sm font-bold border-[1.5px] border-[var(--ink)] transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--ink)] text-[var(--paper)] shadow-[2px_2px_0px_var(--accent)]"
                          : "bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div
                  className="mt-3 p-2.5 border border-[var(--ink)]/25 bg-[var(--paper)] grid grid-cols-4 sm:grid-cols-7 gap-1.5 text-center font-num text-[10px]"
                  dir="ltr"
                >
                  {SIZE_CHART.map((row) => (
                    <div key={row.eu} className="border border-[var(--ink)]/15 p-1">
                      <div className="font-bold">EU {row.eu}</div>
                      <div className="text-[var(--muted)]">{row.cm}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Qty + Primary Purchase Actions */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex items-center border-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] h-12">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-full flex items-center justify-center hover:bg-[var(--ink)] hover:text-[var(--paper)] cursor-pointer"
                    aria-label="تقليل الكمية"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-num w-9 text-center text-sm font-bold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(5, q + 1))}
                    className="w-10 h-full flex items-center justify-center hover:bg-[var(--ink)] hover:text-[var(--paper)] cursor-pointer"
                    aria-label="زيادة الكمية"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    أضف للسلة ·{" "}
                    <span dir="ltr" className="font-num">
                      {formatNumber(product.price * qty)} EGP
                    </span>
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full min-h-[46px] bg-[var(--accent)] text-[var(--paper)] hover:opacity-95 transition-opacity font-extrabold text-sm cursor-pointer"
              >
                اشتري الآن
              </button>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-2 gap-2 text-[11px] sm:text-xs font-bold">
              <div className="border border-[var(--ink)]/25 bg-[var(--paper-alt)] p-2.5 sm:p-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--accent)] shrink-0" />
                <span>معاينة كاملة قبل الدفع</span>
              </div>
              <div className="border border-[var(--ink)]/25 bg-[var(--paper-alt)] p-2.5 sm:p-3 flex items-center gap-2">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--accent)] shrink-0" />
                <span>شحن سريع لكل محافظات مصر</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs */}
        <div className="mt-8 sm:mt-14 border-2 border-[var(--ink)] bg-[var(--paper-alt)]">
          <div className="grid grid-cols-3 border-b-2 border-[var(--ink)]">
            <button
              type="button"
              onClick={() => setActiveTab("specs")}
              className={`py-3 px-2 text-xs sm:text-sm font-black cursor-pointer ${
                activeTab === "specs"
                  ? "bg-[var(--ink)] text-[var(--paper)]"
                  : "hover:bg-[var(--paper)]"
              }`}
            >
              المواصفات
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("shipping")}
              className={`py-3 px-2 text-xs sm:text-sm font-black border-x border-[var(--ink)]/20 cursor-pointer ${
                activeTab === "shipping"
                  ? "bg-[var(--ink)] text-[var(--paper)]"
                  : "hover:bg-[var(--paper)]"
              }`}
            >
              الشحن والاستبدال
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reviews")}
              className={`py-3 px-2 text-xs sm:text-sm font-black cursor-pointer ${
                activeTab === "reviews"
                  ? "bg-[var(--ink)] text-[var(--paper)]"
                  : "hover:bg-[var(--paper)]"
              }`}
            >
              التقييمات (
              <span dir="ltr" className="font-num">
                {reviews.length}
              </span>
              )
            </button>
          </div>

          <div className="p-4 sm:p-6">
            {activeTab === "specs" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="border border-[var(--ink)]/20 p-3 bg-[var(--paper)]">
                  <span className="text-[11px] font-bold text-[var(--muted)] block">
                    الخامة العلوية
                  </span>
                  <strong className="mt-1 block">{product.specs.upper}</strong>
                </div>
                <div className="border border-[var(--ink)]/20 p-3 bg-[var(--paper)]">
                  <span className="text-[11px] font-bold text-[var(--muted)] block">
                    النعل السفلي
                  </span>
                  <strong className="mt-1 block">{product.specs.sole}</strong>
                </div>
                <div className="border border-[var(--ink)]/20 p-3 bg-[var(--paper)]">
                  <span className="text-[11px] font-bold text-[var(--muted)] block">
                    البوكس والملحقات
                  </span>
                  <strong className="mt-1 block">{product.specs.box}</strong>
                </div>
                <div className="border border-[var(--ink)]/20 p-3 bg-[var(--paper)]">
                  <span className="text-[11px] font-bold text-[var(--muted)] block">
                    جودة التقفيل
                  </span>
                  <strong className="mt-1 block">{product.specs.finish}</strong>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed font-semibold text-[var(--ink-soft)]">
                <p>
                  • <strong>توصيل المحافظات:</strong> الغربية{" "}
                  <span dir="ltr" className="font-num">
                    50 EGP
                  </span>{" "}
                  — القاهرة والجيزة والدلتا{" "}
                  <span dir="ltr" className="font-num">
                    65-75 EGP
                  </span>{" "}
                  — الإسكندرية والقناة{" "}
                  <span dir="ltr" className="font-num">
                    85 EGP
                  </span>{" "}
                  — الصعيد{" "}
                  <span dir="ltr" className="font-num">
                    95 EGP
                  </span>
                  .
                </p>
                <p>
                  • <strong>شحن مجاني:</strong> لأي أوردر بقيمة{" "}
                  <span dir="ltr" className="font-num">
                    {formatNumber(STORE_INFO.freeShippingThreshold)} EGP
                  </span>{" "}
                  أو أكثر.
                </p>
                <p>
                  • <strong>المعاينة والاستبدال:</strong> افتح البوكس وعاين
                  الشوز أمام المندوب، ومتاح استبدال المقاس خلال{" "}
                  <span dir="ltr" className="font-num">
                    48
                  </span>{" "}
                  ساعة.
                </p>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 space-y-3">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="border border-[var(--ink)]/25 bg-[var(--paper)] p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-black">
                          {rev.author}{" "}
                          <span className="text-[var(--muted)] font-semibold">
                            · {rev.city} (
                            <span dir="ltr" className="font-num">
                              EU {rev.sizeBought}
                            </span>
                            )
                          </span>
                        </span>
                        <span className="text-[var(--muted)] font-semibold">
                          {rev.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5 text-[var(--accent)]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[var(--ink-soft)]">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddReview}
                  className="lg:col-span-5 border border-[var(--ink)] bg-[var(--paper)] p-4 space-y-3"
                >
                  <h3 className="text-sm font-black">أضف تقييمك للموديل</h3>
                  <input
                    type="text"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="اسمك *"
                    className="w-full h-10 px-3 bg-[var(--paper-alt)] border border-[var(--ink)] text-xs font-semibold"
                    required
                  />
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span>التقييم:</span>
                    {[5, 4, 3].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setReviewRating(r)}
                        dir="ltr"
                        className={`font-num px-2.5 py-1 border border-[var(--ink)] cursor-pointer ${
                          reviewRating === r
                            ? "bg-[var(--accent)] text-[var(--paper)]"
                            : "bg-[var(--paper-alt)]"
                        }`}
                      >
                        {r} ★
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="رأيك في الخامة والمقاس..."
                    rows={3}
                    className="w-full p-2.5 bg-[var(--paper-alt)] border border-[var(--ink)] text-xs font-semibold"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full h-10 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-xs font-bold cursor-pointer"
                  >
                    نشر التقييم
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Related Sneakers */}
        <section className="mt-8 sm:mt-14">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl sm:text-3xl font-black">
              موديلات تانية هتعجبك
            </h2>
            <Link
              href="/shop"
              className="text-xs sm:text-sm font-bold text-[var(--accent)] underline underline-offset-4"
            >
              عرض الكل ←
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Quick-Buy Bar (floating cleanly above pill dock) */}
      <div className="md:hidden fixed bottom-[82px] inset-x-3 z-30 mx-auto max-w-[400px] rounded-2xl bg-[var(--paper)] border-2 border-[var(--ink)] px-3.5 py-2 flex items-center justify-between gap-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
        <div className="min-w-0">
          <span
            dir="ltr"
            className="font-num text-[11px] font-bold text-[var(--muted)] block"
          >
            EU {selectedSize} · ×{qty}
          </span>
          <span
            dir="ltr"
            className="font-num text-base font-bold text-[var(--accent)] block leading-tight"
          >
            {formatNumber(product.price * qty)} EGP
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleBuyNow}
            className="h-10 px-3.5 bg-[var(--accent)] text-[var(--paper)] font-extrabold text-xs cursor-pointer"
          >
            اشتري الآن
          </button>
          <button
            type="button"
            onClick={handleAddToCart}
            className="h-10 px-3.5 bg-[var(--ink)] text-[var(--paper)] font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>أضف للسلة</span>
          </button>
        </div>
      </div>
    </div>
  );
}
