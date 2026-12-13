"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNumber, STORE_INFO } from "@/data/store";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    updateQty,
    removeFromCart,
    cartOpen,
    setCartOpen,
  } = useStore();

  if (!cartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    STORE_INFO.freeShippingThreshold - subtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotal / STORE_INFO.freeShippingThreshold) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65"
      onClick={() => setCartOpen(false)}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="السلة"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:w-[400px] h-full bg-[var(--paper)] text-[var(--ink)] border-r-2 border-[var(--ink)] flex flex-col justify-between overflow-hidden"
      >
        <div className="px-4 py-3.5 border-b-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[var(--accent)]" />
            <h2 className="font-black text-base sm:text-lg">
              سلة المشتريات{" "}
              <span dir="ltr" className="font-num text-sm text-[var(--accent)]">
                ({cartCount})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="w-9 h-9 border border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-[var(--paper)] flex items-center justify-center cursor-pointer"
            aria-label="إغلاق السلة"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="px-4 py-2.5 bg-[var(--ink)] text-[var(--paper)] border-b border-[var(--ink)]">
            <div className="flex items-center gap-2 text-xs font-bold mb-1.5">
              <Truck className="w-4 h-4 text-[var(--accent)] shrink-0" />
              {remainingForFreeShipping === 0 ? (
                <span>حصلت على شحن مجاني لكل المحافظات</span>
              ) : (
                <span>
                  باقي{" "}
                  <strong dir="ltr" className="font-num text-[var(--accent)]">
                    {formatNumber(remainingForFreeShipping)} EGP
                  </strong>{" "}
                  على الشحن المجاني
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-[var(--paper)]/20 overflow-hidden">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="border-2 border-dashed border-[var(--ink)]/30 bg-[var(--paper-alt)] p-8 text-center space-y-3 my-8">
              <ShoppingBag className="w-10 h-10 text-[var(--muted)] mx-auto" />
              <p className="font-bold text-base">السلة فاضية حالياً</p>
              <p className="text-xs text-[var(--muted)]">
                تصفح المتجر واختار الشوز والمقاس اللي يناسبك.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[var(--ink)] text-[var(--paper)] text-xs font-bold"
              >
                دخول المتجر
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="border-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] p-2.5 flex gap-3"
              >
                <Link
                  href={`/shop/${item.product.id}`}
                  onClick={() => setCartOpen(false)}
                  className="relative w-20 h-20 bg-[var(--paper)] border border-[var(--ink)]/20 shrink-0 block"
                >
                  <Image
                    src={item.product.image}
                    alt={item.product.nameEn}
                    fill
                    sizes="80px"
                    className="object-contain p-1.5 mix-blend-multiply"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/shop/${item.product.id}`}
                      onClick={() => setCartOpen(false)}
                      className="min-w-0 block"
                    >
                      <h4
                        dir="ltr"
                        className="font-display text-base leading-tight truncate text-left hover:text-[var(--accent)]"
                      >
                        {item.product.nameEn}
                      </h4>
                      <p dir="ltr" className="font-num text-xs font-bold text-[var(--muted)] text-left mt-0.5">
                        EU {item.size}
                      </p>
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id, item.size)}
                      className="text-[var(--muted)] hover:text-[var(--accent)] p-1 cursor-pointer"
                      aria-label="حذف المنتج"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center border border-[var(--ink)] bg-[var(--paper)]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQty(item.product.id, item.size, item.qty - 1)
                        }
                        className="w-7 h-7 flex items-center justify-center hover:bg-[var(--ink)] hover:text-[var(--paper)] cursor-pointer"
                        aria-label="تقليل الكمية"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-num w-8 text-center text-xs font-bold">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQty(item.product.id, item.size, item.qty + 1)
                        }
                        className="w-7 h-7 flex items-center justify-center hover:bg-[var(--ink)] hover:text-[var(--paper)] cursor-pointer"
                        aria-label="زيادة الكمية"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span dir="ltr" className="font-num text-sm font-bold text-[var(--accent)]">
                      {formatNumber(item.product.price * item.qty)} EGP
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 border-t-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] space-y-2.5">
            <div className="flex items-center justify-between text-sm font-black">
              <span>المجموع الفرعي</span>
              <span dir="ltr" className="font-num text-lg text-[var(--accent)]">
                {formatNumber(subtotal)} EGP
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/cart"
                onClick={() => setCartOpen(false)}
                className="min-h-[44px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors text-xs font-extrabold flex items-center justify-center"
              >
                عرض السلة كاملة
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="min-h-[44px] bg-[var(--accent)] text-[var(--paper)] hover:opacity-95 transition-opacity text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <span>إتمام الطلب</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
