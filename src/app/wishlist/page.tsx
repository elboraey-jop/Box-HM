"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SNEAKER_PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = SNEAKER_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="py-7 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4 mb-6 flex items-end justify-between gap-2">
          <div>
            <h1 className="text-3xl sm:text-5xl font-black">
              قائمة المفضلة{" "}
              <span dir="ltr" className="font-num text-xl sm:text-2xl text-[var(--accent)]">
                ({savedProducts.length})
              </span>
            </h1>
          </div>

          <Link
            href="/shop"
            className="text-xs sm:text-sm font-bold text-[var(--accent)] underline underline-offset-4"
          >
            استكشف المزيد ←
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="border-2 border-dashed border-[var(--ink)]/35 bg-[var(--paper-alt)] p-10 text-center space-y-4">
            <Heart className="w-12 h-12 text-[var(--muted)] mx-auto" />
            <h2 className="text-xl font-black">قائمة المفضلة فاضية</h2>
            <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
              اضغط على علامة القلب فوق أي شوز يعجبك عشان تحفظه هنا وترجعله
              بسهولة.
            </p>
            <Link
              href="/shop"
              className="inline-flex px-6 py-3 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-sm font-extrabold"
            >
              تصفح المتجر
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
