"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNumber, STORE_INFO } from "@/data/store";

export default function CartPage() {
  const {
    cart,
    cartCount,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    promoApplied,
    promoError,
    applyPromo,
    removePromo,
    updateQty,
    updateItemSize,
    removeFromCart,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");

  const remainingForFreeShipping = Math.max(
    0,
    STORE_INFO.freeShippingThreshold - subtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotal / STORE_INFO.freeShippingThreshold) * 100)
  );

  return (
    <div className="py-7 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4 mb-6 flex items-end justify-between gap-2">
          <div>
            <h1 className="text-3xl sm:text-5xl font-black">
              سلة المشتريات{" "}
              <span dir="ltr" className="font-num text-xl sm:text-2xl text-[var(--accent)]">
                ({cartCount})
              </span>
            </h1>
          </div>

          <Link
            href="/shop"
            className="text-xs sm:text-sm font-bold text-[var(--accent)] underline underline-offset-4"
          >
            متابعة التسوق ←
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="border-2 border-dashed border-[var(--ink)]/35 bg-[var(--paper-alt)] p-10 text-center space-y-4">
            <ShoppingBag className="w-12 h-12 text-[var(--muted)] mx-auto" />
            <h2 className="text-xl font-black">سلة المشتريات فاضية حالياً</h2>
            <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
              تصفح كولكشن الشوزات واختار مقاسك المظبوط.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-6 py-3 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-sm font-extrabold"
            >
              دخول المتجر
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              {/* Free Shipping Progress */}
              <div className="border-[1.5px] border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] p-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold mb-2">
                  <Truck className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  {remainingForFreeShipping === 0 ? (
                    <span>حصلت على شحن مجاني لجميع المحافظات</span>
                  ) : (
                    <span>
                      أضف منتجات بقيمة{" "}
                      <strong dir="ltr" className="font-num text-[var(--accent)]">
                        {formatNumber(remainingForFreeShipping)} EGP
                      </strong>{" "}
                      للحصول على شحن مجاني
                    </span>
                  )}
                </div>
                <div className="w-full h-2 bg-[var(--paper)]/20">
                  <div
                    className="h-full bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-3 sm:p-4 flex flex-col sm:flex-row gap-4 shadow-[3px_3px_0px_var(--ink)]"
                >
                  <Link
                    href={`/shop/${item.product.id}`}
                    className="relative w-full sm:w-32 h-32 bg-[var(--paper)] border border-[var(--ink)]/20 shrink-0 block"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.nameEn}
                      fill
                      sizes="130px"
                      className="object-contain p-2 mix-blend-multiply"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          dir="ltr"
                          className="font-num text-[10px] font-bold text-[var(--accent)] uppercase"
                        >
                          {item.product.brand}
                        </span>
                        <Link href={`/shop/${item.product.id}`}>
                          <h2
                            dir="ltr"
                            className="font-display text-xl sm:text-2xl text-[var(--ink)] hover:text-[var(--accent)] text-left"
                          >
                            {item.product.nameEn}
                          </h2>
                        </Link>
                        <span
                          dir="ltr"
                          className="font-num text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] block text-left"
                        >
                          {item.product.categoryAr}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.size)
                        }
                        className="p-2 border border-[var(--ink)]/25 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                        aria-label="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--ink)]/15">
                      <div className="flex items-center gap-3">
                        <label className="text-xs font-bold flex items-center gap-1.5">
                          <span>المقاس:</span>
                          <select
                            value={item.size}
                            onChange={(e) =>
                              updateItemSize(
                                item.product.id,
                                item.size,
                                Number(e.target.value)
                              )
                            }
                            dir="ltr"
                            className="h-9 px-2 bg-[var(--paper)] border border-[var(--ink)] font-num text-xs font-bold cursor-pointer"
                          >
                            {item.product.sizes.map((sz) => (
                              <option key={sz} value={sz}>
                                EU {sz}
                              </option>
                            ))}
                          </select>
                        </label>

                        <div className="inline-flex items-center border border-[var(--ink)] bg-[var(--paper)] h-9">
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(
                                item.product.id,
                                item.size,
                                item.qty - 1
                              )
                            }
                            className="w-8 h-full flex items-center justify-center hover:bg-[var(--ink)] hover:text-[var(--paper)] cursor-pointer"
                            aria-label="تقليل"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-num w-8 text-center text-xs font-bold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(
                                item.product.id,
                                item.size,
                                item.qty + 1
                              )
                            }
                            className="w-8 h-full flex items-center justify-center hover:bg-[var(--ink)] hover:text-[var(--paper)] cursor-pointer"
                            aria-label="زيادة"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="text-left" dir="ltr">
                        <span className="font-num text-lg font-bold text-[var(--accent)]">
                          {formatNumber(item.product.price * item.qty)} EGP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 space-y-4 shadow-[4px_4px_0px_var(--ink)] sticky top-20">
                <h2 className="text-lg font-black border-b border-[var(--ink)]/20 pb-2">
                  ملخص الطلب
                </h2>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-extrabold mb-1.5">
                    <Tag className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>
                      كود خصم (جرّب{" "}
                      <span dir="ltr" className="font-num">
                        {STORE_INFO.promoCode}
                      </span>
                      )
                    </span>
                  </label>
                  {promoApplied ? (
                    <div className="flex items-center justify-between bg-[var(--ink)] text-[var(--paper)] px-3 py-2 text-xs font-bold">
                      <span>
                        تم تطبيق{" "}
                        <span dir="ltr" className="font-num">
                          {STORE_INFO.promoCode} (-10%)
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={removePromo}
                        className="text-[var(--accent)] underline cursor-pointer"
                      >
                        إلغاء
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="SPRINT10"
                        dir="ltr"
                        className="flex-1 h-10 px-3 bg-[var(--paper)] border border-[var(--ink)] text-xs font-num uppercase"
                      />
                      <button
                        type="button"
                        onClick={() => applyPromo(promoInput)}
                        className="px-4 h-10 bg-[var(--ink)] text-[var(--paper)] text-xs font-bold hover:bg-[var(--accent)] cursor-pointer"
                      >
                        تطبيق
                      </button>
                    </div>
                  )}
                  {promoError && (
                    <p className="text-[11px] font-bold text-[var(--accent)] mt-1">
                      {promoError}
                    </p>
                  )}
                </div>

                <div className="space-y-2 text-sm font-bold pt-2 border-t border-[var(--ink)]/20">
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">المجموع الفرعي</span>
                    <span dir="ltr" className="font-num">
                      {formatNumber(subtotal)} EGP
                    </span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-[var(--accent)]">
                      <span>الخصم</span>
                      <span dir="ltr" className="font-num">
                        -{formatNumber(discountAmount)} EGP
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">الشحن التقديري</span>
                    <span dir="ltr" className="font-num">
                      {shippingFee === 0 ? "FREE" : `${formatNumber(shippingFee)} EGP`}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-black pt-2 border-t border-[var(--ink)]/20">
                    <span>الإجمالي</span>
                    <span dir="ltr" className="font-num text-[var(--accent)]">
                      {formatNumber(total)} EGP
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full min-h-[48px] bg-[var(--accent)] text-[var(--paper)] hover:opacity-95 transition-opacity font-extrabold text-sm flex items-center justify-center gap-2"
                >
                  <span>متابعة لإتمام الطلب</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
