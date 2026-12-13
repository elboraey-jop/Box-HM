"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SNEAKER_PRODUCTS, type CategoryType } from "@/data/products";
import { formatNumber } from "@/data/store";
import { ProductCard } from "@/components/ProductCard";

const BRAND_SPINES: {
  id: string;
  label: string;
  code: string;
  heightClass: string;
  tone: "ink" | "crimson" | "paper";
}[] = [
  { id: "ALL", label: "ALL", code: "00", heightClass: "h-24 sm:h-32", tone: "crimson" },
  { id: "Nike", label: "NIKE", code: "01", heightClass: "h-22 sm:h-28", tone: "ink" },
  { id: "Adidas", label: "ADIDAS", code: "02", heightClass: "h-24 sm:h-32", tone: "paper" },
  { id: "New Balance", label: "NEW BAL", code: "03", heightClass: "h-22 sm:h-28", tone: "ink" },
  { id: "Asics", label: "ASICS", code: "04", heightClass: "h-24 sm:h-30", tone: "paper" },
  { id: "Dior", label: "DIOR", code: "05", heightClass: "h-24 sm:h-32", tone: "crimson" },
  { id: "Vans", label: "VANS", code: "06", heightClass: "h-20 sm:h-26", tone: "ink" },
];

const CATEGORY_TABS: { id: "all" | CategoryType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sneakers", label: "Sneakers" },
  { id: "running", label: "Running" },
  { id: "street", label: "Streetwear" },
  { id: "luxury", label: "Luxury" },
];

const ALL_SIZES = [40, 41, 42, 43, 44, 45, 46];
type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export function ShopClient() {
  const searchParams = useSearchParams();
  const initialBrand = searchParams.get("brand") || "ALL";
  const initialCategory =
    (searchParams.get("category") as "all" | CategoryType) || "all";

  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState<"all" | CategoryType>(
    initialCategory
  );
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  useEffect(() => {
    const b = searchParams.get("brand");
    const c = searchParams.get("category") as "all" | CategoryType | null;
    if (b) setSelectedBrand(b);
    if (c) setSelectedCategory(c);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const list = SNEAKER_PRODUCTS.filter((item) => {
      if (selectedBrand !== "ALL" && item.brand !== selectedBrand) return false;
      if (selectedCategory !== "all" && item.category !== selectedCategory)
        return false;
      if (selectedSize !== null && !item.sizes.includes(selectedSize))
        return false;
      if (item.price > maxPrice) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay =
          `${item.nameEn} ${item.brand} ${item.categoryAr} ${item.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [
    selectedBrand,
    selectedCategory,
    selectedSize,
    maxPrice,
    sortBy,
    searchQuery,
  ]);

  const resetFilters = () => {
    setSelectedBrand("ALL");
    setSelectedCategory("all");
    setSelectedSize(null);
    setMaxPrice(3000);
    setSortBy("featured");
    setSearchQuery("");
  };

  const activeFiltersCount =
    (selectedBrand !== "ALL" ? 1 : 0) +
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedSize !== null ? 1 : 0) +
    (maxPrice < 3000 ? 1 : 0);

  return (
    <div className="py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        {/* Header + Brand Shelf */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b-[1.5px] border-[var(--ink)] pb-5 mb-6">
          <div>
            <h1 className="text-3xl sm:text-5xl font-black text-[var(--ink)] leading-none">
              كل الشوزات{" "}
              <span dir="ltr" className="font-num text-xl sm:text-2xl text-[var(--accent)]">
                ({filteredProducts.length})
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-[var(--muted)] font-semibold mt-1.5">
              اختار البراند من الرف أو فلتر بالمقاس والسعر.
            </p>
          </div>

          <div
            className="flex items-end gap-1.5 overflow-x-auto no-scrollbar pt-3 pb-1 px-1"
            dir="ltr"
          >
            {BRAND_SPINES.map((spine) => {
              const isActive = selectedBrand === spine.id;
              const toneClasses =
                spine.tone === "crimson"
                  ? "bg-[var(--accent)] text-[var(--paper)]"
                  : spine.tone === "ink"
                  ? "bg-[var(--ink)] text-[var(--paper)]"
                  : "bg-[var(--paper-alt)] text-[var(--ink)]";
              return (
                <button
                  key={spine.id}
                  type="button"
                  onClick={() => setSelectedBrand(spine.id)}
                  className={`shrink-0 w-10 sm:w-11 ${spine.heightClass} ${toneClasses} border-[1.5px] border-[var(--ink)] flex flex-col items-center justify-between py-2 transition-transform duration-150 cursor-pointer ${
                    isActive
                      ? "-translate-y-2 rotate-3 ring-2 ring-[var(--accent)] shadow-[3px_3px_0px_var(--ink)]"
                      : "hover:-translate-y-1 opacity-90 hover:opacity-100"
                  }`}
                >
                  <span className="font-display text-[10px] sm:text-xs tracking-wider uppercase [writing-mode:vertical-rl] rotate-180 leading-none pt-1">
                    {spine.label}
                  </span>
                  <span className="font-num text-[9px] font-bold opacity-80">
                    {spine.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search + Sort + Mobile Filter */}
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between mb-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[var(--muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم الشوز أو البراند..."
              className="w-full h-11 pr-9 pl-3 bg-[var(--paper-alt)] border-[1.5px] border-[var(--ink)] text-sm font-semibold focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="flex-1 sm:flex-none h-11 px-3 bg-[var(--paper-alt)] border-[1.5px] border-[var(--ink)] text-xs sm:text-sm font-bold focus:outline-none"
              aria-label="ترتيب المنتجات"
            >
              <option value="featured">الأكثر مبيعاً</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
              <option value="rating">الأعلى تقييماً</option>
            </select>

            <button
              type="button"
              onClick={() => setFilterSheetOpen(true)}
              className="h-11 px-4 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>فلتر</span>
              {activeFiltersCount > 0 && (
                <span
                  dir="ltr"
                  className="font-num px-1.5 py-0.5 bg-[var(--accent)] text-[var(--paper)] text-[10px] border border-[var(--paper)]/40"
                >
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-5 border-b border-[var(--ink)]/20">
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              dir="ltr"
              className={`shrink-0 min-h-[38px] px-4 font-num text-xs font-bold uppercase tracking-wider border-[1.5px] border-[var(--ink)] transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-[var(--accent)] text-[var(--paper)]"
                  : "bg-[var(--paper-alt)] text-[var(--ink)] hover:border-[var(--accent)]"
              }`}
            >
              {cat.label}
            </button>
          ))}

          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="shrink-0 px-3 text-xs font-bold text-[var(--accent)] underline underline-offset-4 cursor-pointer"
            >
              مسح الكل
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="border-2 border-dashed border-[var(--ink)]/40 bg-[var(--paper-alt)] p-10 text-center space-y-3">
            <p className="font-black text-lg text-[var(--ink)]">
              مفيش شوزات مطابقة للفلاتر المختارة حالياً
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 bg-[var(--ink)] text-[var(--paper)] text-sm font-bold cursor-pointer"
            >
              عرض كل الموديلات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((shoe, idx) => (
              <ProductCard key={shoe.id} product={shoe} priority={idx < 4} />
            ))}
          </div>
        )}
      </div>

      {/* Filter Modal / Mobile Sheet */}
      {filterSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/65"
          onClick={() => setFilterSheetOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full md:max-w-lg bg-[var(--paper)] text-[var(--ink)] border-t-2 md:border-2 border-[var(--ink)] rounded-t-2xl md:rounded-none p-5 space-y-5 max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[var(--ink)]/20 pb-3">
              <h2 className="font-black text-lg">فلترة بالمقاس والسعر</h2>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="w-9 h-9 border border-[var(--ink)] flex items-center justify-center cursor-pointer"
                aria-label="إغلاق الفلتر"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-black mb-2">
                المقاس المتاح
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2" dir="ltr">
                <button
                  type="button"
                  onClick={() => setSelectedSize(null)}
                  className={`h-10 font-num text-xs font-bold border border-[var(--ink)] cursor-pointer ${
                    selectedSize === null
                      ? "bg-[var(--ink)] text-[var(--paper)]"
                      : "bg-[var(--paper-alt)]"
                  }`}
                >
                  ALL
                </button>
                {ALL_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`h-10 font-num text-xs font-bold border border-[var(--ink)] cursor-pointer ${
                      selectedSize === sz
                        ? "bg-[var(--accent)] text-[var(--paper)]"
                        : "bg-[var(--paper-alt)]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-black mb-2">
                <span>أقصى سعر</span>
                <span dir="ltr" className="font-num text-[var(--accent)]">
                  {formatNumber(maxPrice)} EGP
                </span>
              </div>
              <input
                type="range"
                min={1200}
                max={3000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
              <div
                className="flex justify-between font-num text-[10px] text-[var(--muted)] mt-1"
                dir="ltr"
              >
                <span>1,200 EGP</span>
                <span>2,000 EGP</span>
                <span>3,000 EGP</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setFilterSheetOpen(false);
                }}
                className="min-h-[44px] border-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] font-bold text-xs cursor-pointer"
              >
                إعادة ضبط
              </button>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="min-h-[44px] bg-[var(--ink)] text-[var(--paper)] font-extrabold text-xs cursor-pointer"
              >
                عرض النتائج (<span dir="ltr" className="font-num">{filteredProducts.length}</span>)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
