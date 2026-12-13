import Link from "next/link";
import Image from "next/image";
import { ArrowDownLeft } from "lucide-react";
import { formatNumber, STORE_INFO } from "@/data/store";
import { SNEAKER_PRODUCTS } from "@/data/products";

export function HeroSection() {
  const heroShoe = SNEAKER_PRODUCTS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-[1.5px] border-[var(--ink)] pt-3 pb-7 md:pt-10 md:pb-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-[36%] w-44 h-44 md:w-72 md:h-72 rounded-full bg-halftone opacity-15"
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 relative z-10">
        {/* Top Tagline Row */}
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-2 mb-3 md:mb-5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-[var(--ink)] text-[var(--paper)] text-[11px] sm:text-xs font-bold">
              كولكشن سمنود
            </span>
            <span className="h-[1.5px] w-5 sm:w-10 bg-[var(--accent)]" />
            <span className="text-[11px] sm:text-xs font-extrabold text-[var(--accent)]">
              شوزات رجالي مختارة بعناية
            </span>
          </div>

          <span
            dir="ltr"
            className="hidden sm:inline-block font-num text-[11px] sm:text-xs font-bold text-[var(--muted)] border border-[var(--ink)]/25 px-2.5 py-0.5 bg-[var(--paper-alt)]"
          >
            {STORE_INFO.instagramFollowers} FOLLOWERS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Typography + Copy */}
          <div className="lg:col-span-7 relative text-center lg:text-right">
            <div className="relative py-1 md:py-2" dir="ltr">
              <svg
                aria-hidden="true"
                viewBox="0 0 800 120"
                className="pointer-events-none absolute -left-4 right-0 top-[54%] -translate-y-1/2 w-[108%] h-12 sm:h-20 md:h-24 text-[var(--accent)] opacity-90 -rotate-2"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,62 Q180,28 390,54 T800,34 L800,82 Q600,104 380,84 T0,98 Z"
                  fill="currentColor"
                />
              </svg>

              <h1 className="relative z-10 font-display uppercase leading-[0.86] tracking-[0.01em] select-none text-center lg:text-left">
                <span className="block text-[clamp(3.4rem,15vw,8.2rem)] text-[var(--ink)]">
                  BOX &amp; HM
                </span>
                <span className="block text-[clamp(2.9rem,13vw,7.4rem)] text-stroke-ink -mt-1 sm:-mt-2">
                  SNEAKERS
                </span>
              </h1>
            </div>

            <div className="mt-3 sm:mt-5 max-w-xl mx-auto lg:mx-0">
              <p className="text-base sm:text-2xl md:text-[26px] font-extrabold leading-snug text-[var(--ink)]">
                أقوى تشكيلة شوزات رجالي بخامات عالية وتقفيل يفرق من أول خطوة.
              </p>
              <p className="mt-1.5 text-xs sm:text-base text-[var(--muted)] font-medium leading-relaxed">
                اختار مقاسك وأطلب أونلاين بالمعاينة الكاملة قبل الاستلام مع
                شحن سريع لكل محافظات مصر.
              </p>
            </div>

            {/* Single Focused Primary CTA */}
            <div className="mt-4 sm:mt-5 flex justify-center lg:justify-start">
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors font-extrabold text-sm sm:text-base border-[1.5px] border-[var(--ink)] shadow-[4px_4px_0px_var(--accent)]"
              >
                <span>تسوق الآن</span>
                <ArrowDownLeft className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-5 pt-3.5 border-t-[1.5px] border-[var(--ink)]/20 grid grid-cols-3 gap-2 sm:gap-4 text-xs">
              <div>
                <span className="block text-[10px] sm:text-[11px] text-[var(--muted)] font-bold">
                  المقاسات
                </span>
                <span
                  className="font-num font-bold text-[var(--ink)] text-xs sm:text-sm"
                  dir="ltr"
                >
                  EU 40 — 46
                </span>
              </div>
              <div>
                <span className="block text-[10px] sm:text-[11px] text-[var(--muted)] font-bold">
                  التوصيل
                </span>
                <span className="font-bold text-[var(--ink)] text-xs sm:text-sm">
                  كل محافظات مصر
                </span>
              </div>
              <div>
                <span className="block text-[10px] sm:text-[11px] text-[var(--muted)] font-bold">
                  الضمان
                </span>
                <span className="font-bold text-[var(--accent)] text-xs sm:text-sm">
                  معاينة قبل الاستلام
                </span>
              </div>
            </div>
          </div>

          {/* Hero Sneaker Showcase (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="relative border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-3 sm:p-5 shadow-[5px_5px_0px_var(--ink)]">
              <div className="flex items-center justify-between border-b border-[var(--ink)]/20 pb-2 mb-2">
                <span
                  className="px-2 py-0.5 bg-[var(--accent)] text-[var(--paper)] font-num text-[11px] font-bold tracking-wider"
                  dir="ltr"
                >
                  {heroShoe.badge}
                </span>
                <span
                  className="font-num text-[11px] font-bold text-[var(--ink)]"
                  dir="ltr"
                >
                  {heroShoe.brand}
                </span>
              </div>

              <Link
                href={`/shop/${heroShoe.id}`}
                className="group relative block w-full aspect-[4/3] overflow-hidden bg-[var(--paper)] border border-[var(--ink)]/15"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-halftone opacity-[0.07]"
                />
                <Image
                  src={heroShoe.image}
                  alt={heroShoe.nameEn}
                  fill
                  sizes="(max-width: 768px) 92vw, 42vw"
                  className="object-contain p-0 mix-blend-multiply scale-[1.35] group-hover:scale-[1.42] transition-transform duration-200"
                  priority
                />
                <span className="absolute bottom-2 left-2 bg-[var(--ink)] text-[var(--paper)] px-2.5 py-1 text-[11px] font-bold">
                  اختار المقاس →
                </span>
              </Link>

              <div className="mt-3 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-2 text-center sm:text-right">
                <div>
                  <h2
                    className="font-display text-xl sm:text-2xl tracking-wide text-[var(--ink)] leading-none text-center sm:text-left"
                    dir="ltr"
                  >
                    {heroShoe.nameEn}
                  </h2>
                  <p
                    dir="ltr"
                    className="font-num text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mt-1 text-center sm:text-left"
                  >
                    {heroShoe.categoryAr}
                  </p>
                </div>
                <div className="text-center sm:text-left shrink-0" dir="ltr">
                  <span className="block text-[11px] line-through text-[var(--muted)] font-num">
                    {formatNumber(heroShoe.oldPrice)} EGP
                  </span>
                  <span className="font-num text-lg sm:text-xl font-bold text-[var(--accent)]">
                    {formatNumber(heroShoe.price)} EGP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
