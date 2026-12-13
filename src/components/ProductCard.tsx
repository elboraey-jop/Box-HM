"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpLeft, Heart, Star } from "lucide-react";
import type { SneakerProduct } from "@/data/products";
import { formatNumber } from "@/data/store";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: SneakerProduct;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useStore();
  const liked = isWishlisted(product.id);
  const discountPct = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <article className="group border-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] hover:shadow-[4px_4px_0px_var(--ink)] transition-shadow duration-150 flex flex-col justify-between">
      {/* Large Image Frame */}
      <Link
        href={`/shop/${product.id}`}
        className="relative aspect-[4/3] sm:aspect-square bg-[var(--paper)] border-b-[1.5px] border-[var(--ink)] overflow-hidden block"
      >
        {discountPct > 0 && (
          <span
            dir="ltr"
            className="font-num absolute top-1.5 right-1.5 z-10 px-1.5 py-0.5 bg-[var(--accent)] text-[var(--paper)] text-[10px] font-bold"
          >
            -{discountPct}%
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={liked ? "إزالة من المفضلة" : "إضافة للمفضلة"}
          className={`absolute top-1.5 left-1.5 z-10 w-8 h-8 border border-[var(--ink)]/30 flex items-center justify-center transition-colors cursor-pointer ${
            liked
              ? "bg-[var(--accent)] text-[var(--paper)] border-[var(--ink)]"
              : "bg-[var(--paper-alt)]/90 text-[var(--ink)] hover:border-[var(--ink)]"
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${liked ? "fill-current" : ""}`} />
        </button>

        <Image
          src={product.image}
          alt={product.nameEn}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          decoding="async"
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
          className="object-contain p-0 mix-blend-multiply scale-[1.35] group-hover:scale-[1.42] transition-transform duration-200"
        />
      </Link>

      {/* Centered Horizontally & Vertically Content */}
      <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col items-center justify-center text-center gap-2">
        <Link
          href={`/shop/${product.id}`}
          className="w-full flex-1 flex flex-col items-center justify-center text-center"
        >
          <div className="flex items-center justify-center gap-2" dir="ltr">
            <span className="font-num text-[10px] font-bold text-[var(--accent)] uppercase tracking-wider">
              {product.brand}
            </span>
            <span className="text-[var(--muted)] text-[10px]">•</span>
            <span className="inline-flex items-center gap-0.5 font-num text-[10px] font-bold text-[var(--ink)]">
              <Star className="w-3 h-3 fill-[var(--accent)] text-[var(--accent)]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3
            dir="ltr"
            className="font-display text-base sm:text-xl leading-tight text-[var(--ink)] text-center mt-1 line-clamp-1 group-hover:text-[var(--accent)] transition-colors"
          >
            {product.nameEn}
          </h3>
          <span
            dir="ltr"
            className="font-num text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] block mt-0.5 text-center"
          >
            {product.categoryAr}
          </span>
        </Link>

        <div className="w-full">
          <div
            className="flex items-baseline justify-center gap-2 pt-2 border-t border-[var(--ink)]/15"
            dir="ltr"
          >
            <span className="font-num text-sm sm:text-base font-bold text-[var(--ink)]">
              {formatNumber(product.price)} EGP
            </span>
            <span className="font-num text-[10px] text-[var(--muted)] line-through">
              {formatNumber(product.oldPrice)} EGP
            </span>
          </div>

          <Link
            href={`/shop/${product.id}`}
            className="mt-2 w-full min-h-[38px] bg-[var(--ink)] text-[var(--paper)] group-hover:bg-[var(--accent)] transition-colors text-xs font-bold flex items-center justify-center gap-1"
          >
            <span>اختار المقاس</span>
            <ArrowUpLeft className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
