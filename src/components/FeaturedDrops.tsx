import Link from "next/link";
import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";
import { SNEAKER_PRODUCTS } from "@/data/products";
import { formatNumber } from "@/data/store";

export function FeaturedDrops() {
  const featured = SNEAKER_PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section
      id="drops"
      className="py-8 sm:py-14 md:py-18 border-b-[1.5px] border-[var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-2 sm:gap-3 mb-5 sm:mb-8 text-center sm:text-right">
          <div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)] leading-none">
              أقوى الموديلات
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[var(--muted)] mt-2">
              الأكثر طلباً في فروع سمنود وأوردرات الأونلاين.
            </p>
          </div>

          <Link
            href="/shop"
            className="text-xs sm:text-sm font-black text-[var(--accent)] underline underline-offset-4"
          >
            عرض كل المتجر ←
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
          {featured.map((shoe) => {
            const isDark = shoe.darkCard;
            return (
              <Link
                key={shoe.id}
                href={`/shop/${shoe.id}`}
                className={`group relative border-2 border-[var(--ink)] transition-transform duration-150 hover:-translate-y-1 flex flex-col justify-between ${
                  isDark
                    ? "bg-[var(--ink)] text-[var(--paper)] shadow-[3px_3px_0px_var(--accent)] sm:shadow-[5px_5px_0px_var(--accent)]"
                    : "bg-[var(--paper-alt)] text-[var(--ink)] shadow-[3px_3px_0px_var(--ink)] sm:shadow-[5px_5px_0px_var(--ink)]"
                }`}
              >
                <div className="relative h-36 sm:h-64 bg-[var(--paper)] border-b-2 border-[var(--ink)] overflow-hidden">
                  <span
                    dir="ltr"
                    className="font-num absolute top-0 right-0 z-10 bg-[var(--ink)] text-[var(--paper)] text-sm sm:text-2xl font-bold px-2 sm:px-3 py-0.5 sm:py-1 leading-none border-b-2 border-l-2 border-[var(--ink)]"
                  >
                    {shoe.code}
                  </span>

                  <Image
                    src={shoe.image}
                    alt={shoe.nameEn}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 48vw, 48vw"
                    className="object-contain p-0 mix-blend-multiply scale-[1.35] group-hover:scale-[1.42] transition-transform duration-200"
                  />
                </div>

                {/* Centered Horizontally & Vertically */}
                <div className="p-2.5 sm:p-6 flex-1 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
                  <div
                    className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5"
                    dir="ltr"
                  >
                    <span
                      className={`font-num text-[9px] sm:text-[11px] font-bold tracking-widest uppercase ${
                        isDark ? "text-[var(--paper)]/70" : "text-[var(--muted)]"
                      }`}
                    >
                      {shoe.brand}
                    </span>

                    <span className="px-1.5 sm:px-2 py-0.5 bg-[var(--accent)] text-[var(--paper)] font-num text-[8px] sm:text-[10px] font-bold tracking-wider">
                      {shoe.badge}
                    </span>
                  </div>

                  <div className="space-y-1 sm:space-y-1.5 w-full">
                    <h3
                      dir="ltr"
                      className="font-display text-base sm:text-3xl tracking-wide leading-tight text-center line-clamp-1"
                    >
                      {shoe.nameEn}
                    </h3>
                    <p
                      className={`hidden sm:block text-xs font-bold max-w-md mx-auto leading-relaxed ${
                        isDark ? "text-[var(--paper)]/75" : "text-[var(--muted)]"
                      }`}
                    >
                      {shoe.descriptionAr}
                    </p>
                  </div>

                  <div
                    className={`w-full pt-2 sm:pt-3 mt-0.5 sm:mt-1 border-t flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-5 ${
                      isDark
                        ? "border-[var(--paper)]/20"
                        : "border-[var(--ink)]/20"
                    }`}
                  >
                    <div
                      className="flex items-baseline justify-center gap-1.5 sm:gap-2"
                      dir="ltr"
                    >
                      <span className="font-num text-sm sm:text-xl font-bold text-[var(--accent)]">
                        {formatNumber(shoe.price)} EGP
                      </span>
                      <span
                        className={`font-num text-[10px] sm:text-xs line-through ${
                          isDark ? "text-[var(--paper)]/45" : "text-[var(--muted)]"
                        }`}
                      >
                        {formatNumber(shoe.oldPrice)} EGP
                      </span>
                    </div>

                    <span className="inline-flex items-center justify-center gap-1 font-bold text-[11px] sm:text-sm group-hover:text-[var(--accent)] transition-colors">
                      <span>عرض التفاصيل</span>
                      <ArrowUpLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
