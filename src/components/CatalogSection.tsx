import Link from "next/link";
import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";
import { SNEAKER_PRODUCTS } from "@/data/products";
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
  { id: "Nike", label: "NIKE", code: "01", heightClass: "h-20 sm:h-28", tone: "ink" },
  { id: "Adidas", label: "ADIDAS", code: "02", heightClass: "h-24 sm:h-32", tone: "paper" },
  { id: "New Balance", label: "NEW BAL", code: "03", heightClass: "h-20 sm:h-28", tone: "ink" },
  { id: "Asics", label: "ASICS", code: "04", heightClass: "h-22 sm:h-30", tone: "paper" },
  { id: "Dior", label: "DIOR", code: "05", heightClass: "h-24 sm:h-32", tone: "crimson" },
  { id: "Vans", label: "VANS", code: "06", heightClass: "h-20 sm:h-26", tone: "ink" },
];

export function CatalogSection() {
  const newArrivals = SNEAKER_PRODUCTS.slice(4, 8);
  const ledgerItems = SNEAKER_PRODUCTS.filter((p) => p.ledgerRow);

  return (
    <section
      id="catalog"
      className="py-10 sm:py-14 md:py-18 border-b-[1.5px] border-[var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-5 sm:gap-6 border-b-[1.5px] border-[var(--ink)] pb-5 mb-6 text-center lg:text-right">
          <div>
            <h2 className="text-3xl sm:text-5xl font-black text-[var(--ink)] leading-tight">
              أحدث الموديلات
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)] font-semibold mt-1">
              اختار البراند المفضل أو تصفح أحدث القطع المتاحة الآن.
            </p>
          </div>

          <div
            className="flex items-end gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pt-3 pb-1 px-1"
            dir="ltr"
          >
            {BRAND_SPINES.map((spine) => {
              const toneClasses =
                spine.tone === "crimson"
                  ? "bg-[var(--accent)] text-[var(--paper)]"
                  : spine.tone === "ink"
                  ? "bg-[var(--ink)] text-[var(--paper)]"
                  : "bg-[var(--paper-alt)] text-[var(--ink)]";
              const href =
                spine.id === "ALL"
                  ? "/shop"
                  : `/shop?brand=${encodeURIComponent(spine.id)}`;
              return (
                <Link
                  key={spine.id}
                  href={href}
                  className={`shrink-0 w-10 sm:w-12 ${spine.heightClass} ${toneClasses} border-[1.5px] border-[var(--ink)] flex flex-col items-center justify-between py-2 hover:-translate-y-2 transition-transform duration-150`}
                >
                  <span className="font-display text-[11px] sm:text-xs tracking-wider uppercase [writing-mode:vertical-rl] rotate-180 leading-none pt-1">
                    {spine.label}
                  </span>
                  <span className="font-num text-[9px] font-bold opacity-80">
                    {spine.code}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {newArrivals.map((shoe) => (
            <ProductCard key={shoe.id} product={shoe} />
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <Link
            href="/shop"
            className="min-h-[48px] px-8 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors font-extrabold text-sm flex items-center gap-2 shadow-[4px_4px_0px_var(--accent)]"
          >
            <span>
              تصفح المتجر الكامل (
              <span dir="ltr" className="font-num">
                {SNEAKER_PRODUCTS.length}
              </span>{" "}
              شوز)
            </span>
            <ArrowUpLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* Best Sellers Ledger with Shoe Thumbnails */}
        <div className="mt-10 sm:mt-14">
          <div className="mb-3">
            <span className="text-xs font-extrabold text-[var(--muted)]">
              الأكثر طلباً هذا الأسبوع
            </span>
          </div>

          <div className="border-t-[1.5px] border-[var(--ink)]">
            {ledgerItems.map((item, idx) => (
              <Link
                key={`ledger-${item.id}`}
                href={`/shop/${item.id}`}
                className="w-full text-right border-b-[1.5px] border-[var(--ink)] py-2.5 sm:py-3.5 px-1 sm:px-2 flex items-center justify-between gap-3 hover:bg-[var(--paper-alt)] transition-colors group"
              >
                <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                  <span
                    dir="ltr"
                    className="font-num text-xs font-bold text-[var(--muted)] shrink-0 w-5"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative w-14 h-12 sm:w-16 sm:h-14 border border-[var(--ink)]/25 bg-[var(--paper-alt)] overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.nameEn}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="64px"
                      className="object-contain p-0 scale-[1.3] mix-blend-multiply group-hover:scale-[1.38] transition-transform duration-150"
                    />
                  </div>

                  <div className="min-w-0">
                    <span
                      dir="ltr"
                      className="font-display text-base sm:text-2xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors block truncate text-left"
                    >
                      {item.nameEn}
                    </span>
                    <span
                      dir="ltr"
                      className="font-num text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] block truncate text-left"
                    >
                      {item.categoryAr}
                    </span>
                  </div>
                </div>

                <div
                  className="flex items-center gap-2 sm:gap-4 shrink-0"
                  dir="ltr"
                >
                  <span className="font-num text-xs sm:text-base font-bold text-[var(--ink)]">
                    {formatNumber(item.price)} EGP
                  </span>
                  <ArrowUpLeft className="w-4 h-4 text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
