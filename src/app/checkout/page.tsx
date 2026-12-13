"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Banknote,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useStore, type PaymentMethod } from "@/context/StoreContext";
import {
  formatNumber,
  getShippingCost,
  GOVERNORATE_SHIPPING,
  STORE_INFO,
} from "@/data/store";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    subtotal,
    discountAmount,
    promoApplied,
    promoCode,
    user,
    placeOrder,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [altPhone, setAltPhone] = useState("");
  const [governorate, setGovernorate] = useState<string>("الغربية");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name);
      setCustomerPhone((prev) => prev || user.phone);
      setGovernorate((prev) => user.governorate || prev);
    }
  }, [user]);

  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const dynamicShipping = getShippingCost(governorate, afterDiscount);
  const finalTotal = afterDiscount + dynamicShipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setError("من فضلك أدخل الاسم بالكامل ورقم الموبايل");
      return;
    }
    if (!city.trim() || !address.trim()) {
      setError("من فضلك أدخل المركز أو المدينة والعنوان بالتفصيل للشحن");
      return;
    }
    setError("");
    const order = placeOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      altPhone: altPhone.trim() || undefined,
      governorate,
      city: city.trim(),
      address: address.trim(),
      notes: notes.trim() || undefined,
      paymentMethod,
    });
    router.push(`/checkout/success?order=${encodeURIComponent(order.id)}`);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-3xl font-black">مفيش منتجات في السلة لإتمام الطلب</h1>
        <p className="text-sm text-[var(--muted)]">
          اختار الشوز والمقاس الأول من المتجر وبعدين كمّل خطوة الدفع.
        </p>
        <Link
          href="/shop"
          className="inline-flex px-6 py-3 bg-[var(--ink)] text-[var(--paper)] text-sm font-extrabold"
        >
          تصفح الشوزات
        </Link>
      </div>
    );
  }

  return (
    <div className="py-7 sm:py-11">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4 mb-6">
          <h1 className="text-3xl sm:text-5xl font-black">إتمام الطلب</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-7 space-y-5">
            {/* Step 1 */}
            <section className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-[var(--ink)]/20 pb-2.5">
                <span
                  dir="ltr"
                  className="font-num px-2 py-0.5 bg-[var(--ink)] text-[var(--paper)] text-xs font-bold"
                >
                  01
                </span>
                <h2 className="text-base sm:text-lg font-black">بيانات العميل</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">
                    الاسم بالكامل *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثال: أحمد محمد السيد"
                    className="w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm font-semibold focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    رقم الموبايل *
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="010xxxxxxxx"
                    dir="ltr"
                    className="font-num w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    رقم احتياطي (اختياري)
                  </label>
                  <input
                    type="tel"
                    value={altPhone}
                    onChange={(e) => setAltPhone(e.target.value)}
                    placeholder="011xxxxxxxx"
                    dir="ltr"
                    className="font-num w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>
            </section>

            {/* Step 2 */}
            <section className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-[var(--ink)]/20 pb-2.5">
                <span
                  dir="ltr"
                  className="font-num px-2 py-0.5 bg-[var(--ink)] text-[var(--paper)] text-xs font-bold"
                >
                  02
                </span>
                <h2 className="text-base sm:text-lg font-black">
                  عنوان الشحن والتوصيل
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    المحافظة *
                  </label>
                  <select
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm font-bold"
                  >
                    {STORE_INFO.governorates.map((gov) => (
                      <option key={gov} value={gov}>
                        {gov} ({GOVERNORATE_SHIPPING[gov]} EGP)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    المدينة / المركز *
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="مثال: سمنود / طنطا / مدينة نصر"
                    className="w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm font-semibold"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">
                    العنوان بالتفصيل وعلامة مميزة *
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="الشارع، رقم العمارة، الدور، أقرب علامة مميزة"
                    className="w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  ملاحظات إضافية (اختياري)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثال: الاتصال قبل الوصول بنصف ساعة"
                  className="w-full h-10 px-3 bg-[var(--paper)] border border-[var(--ink)] text-xs font-semibold"
                />
              </div>
            </section>

            {/* Step 3 */}
            <section className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-[var(--ink)]/20 pb-2.5">
                <span
                  dir="ltr"
                  className="font-num px-2 py-0.5 bg-[var(--ink)] text-[var(--paper)] text-xs font-bold"
                >
                  03
                </span>
                <h2 className="text-base sm:text-lg font-black">طريقة الدفع</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cod")}
                  className={`p-3 border-[1.5px] border-[var(--ink)] text-right flex flex-col gap-1 cursor-pointer ${
                    paymentMethod === "cod"
                      ? "bg-[var(--accent)] text-[var(--paper)]"
                      : "bg-[var(--paper)]"
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  <span className="text-xs font-black">الدفع عند الاستلام</span>
                  <span className="text-[11px] opacity-85">
                    مع المعاينة الكاملة
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("vodafone-cash")}
                  className={`p-3 border-[1.5px] border-[var(--ink)] text-right flex flex-col gap-1 cursor-pointer ${
                    paymentMethod === "vodafone-cash"
                      ? "bg-[var(--accent)] text-[var(--paper)]"
                      : "bg-[var(--paper)]"
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span className="text-xs font-black">فودافون كاش</span>
                  <span className="text-[11px] opacity-85">
                    تحويل بعد تأكيد الأوردر
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("instapay")}
                  className={`p-3 border-[1.5px] border-[var(--ink)] text-right flex flex-col gap-1 cursor-pointer ${
                    paymentMethod === "instapay"
                      ? "bg-[var(--accent)] text-[var(--paper)]"
                      : "bg-[var(--paper)]"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs font-black">إنستا باي</span>
                  <span className="text-[11px] opacity-85">دفع لحظي آمن</span>
                </button>
              </div>
            </section>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5">
            <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 space-y-4 shadow-[5px_5px_0px_var(--ink)] sticky top-20">
              <h2 className="text-lg font-black border-b border-[var(--ink)]/20 pb-2">
                مراجعة الأوردر (<span dir="ltr" className="font-num">{cart.length}</span>)
              </h2>

              <div className="space-y-3 max-h-72 overflow-y-auto pl-1">
                {cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex items-center gap-3 border-b border-[var(--ink)]/15 pb-2.5"
                  >
                    <div className="relative w-14 h-14 bg-[var(--paper)] border border-[var(--ink)]/20 shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.nameEn}
                        fill
                        sizes="56px"
                        className="object-contain p-1 mix-blend-multiply"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        dir="ltr"
                        className="font-display text-sm truncate text-left"
                      >
                        {item.product.nameEn}
                      </p>
                      <p dir="ltr" className="font-num text-[11px] font-bold text-[var(--muted)] text-left">
                        EU {item.size} × {item.qty}
                      </p>
                    </div>
                    <span dir="ltr" className="font-num text-xs font-bold shrink-0">
                      {formatNumber(item.product.price * item.qty)} EGP
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm font-bold pt-2">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">المجموع الفرعي</span>
                  <span dir="ltr" className="font-num">
                    {formatNumber(subtotal)} EGP
                  </span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-[var(--accent)]">
                    <span>الخصم ({promoCode})</span>
                    <span dir="ltr" className="font-num">
                      -{formatNumber(discountAmount)} EGP
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">
                    الشحن ({governorate})
                  </span>
                  <span dir="ltr" className="font-num">
                    {dynamicShipping === 0
                      ? "FREE"
                      : `${formatNumber(dynamicShipping)} EGP`}
                  </span>
                </div>
                <div className="flex justify-between text-xl font-black pt-2 border-t-2 border-[var(--ink)]">
                  <span>الإجمالي النهائي</span>
                  <span dir="ltr" className="font-num text-[var(--accent)]">
                    {formatNumber(finalTotal)} EGP
                  </span>
                </div>
              </div>

              {error && (
                <p className="p-2.5 bg-[var(--accent)]/10 border border-[var(--accent)] text-xs font-bold text-[var(--accent)]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[50px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors font-extrabold text-sm sm:text-base cursor-pointer"
              >
                تأكيد الطلب الآن
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-[var(--muted)]">
                <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                <span>حق المعاينة الكاملة قبل الاستلام مضمون</span>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
