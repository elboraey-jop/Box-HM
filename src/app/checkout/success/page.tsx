"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, PackageSearch } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNumber, STORE_INFO } from "@/data/store";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order") || "";
  const { orders } = useStore();

  const order = orders.find((o) => o.id === orderId) || orders[0];

  const whatsappText = order
    ? `السلام عليكم، تم تأكيد أوردر رقم ${order.id} من موقع BOX & HM
الاسم: ${order.customerName}
الموبايل: ${order.customerPhone}
العنوان: ${order.governorate} - ${order.city} (${order.address})
المنتجات:
${order.items
  .map(
    (i) =>
      `- ${i.nameEn} | EU ${i.size} × ${i.qty} = ${formatNumber(i.price * i.qty)} EGP`
  )
  .join("\n")}
الإجمالي النهائي: ${formatNumber(order.total)} EGP`
    : "السلام عليكم، أستفسر عن طلبي من موقع BOX & HM";

  const waUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-10 sm:py-16">
      <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 sm:p-8 shadow-[6px_6px_0px_var(--accent)] space-y-6">
        <div className="text-center space-y-2 border-b border-[var(--ink)]/20 pb-6">
          <CheckCircle2 className="w-14 h-14 text-[var(--accent)] mx-auto" />
          <span
            dir="ltr"
            className="font-num inline-block px-3 py-1 bg-[var(--ink)] text-[var(--paper)] text-xs font-bold"
          >
            {order?.id || "BHM-NEW"}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black mt-2">
            تم تسجيل طلبك بنجاح!
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted)] font-semibold">
            شكراً ليك يا {order?.customerName || "بطل"} — فريق BOX &amp; HM
            هيراجع الطلب ويتواصل معاك لتأكيد الشحن.
          </p>
        </div>

        {order && (
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[var(--paper)] p-3.5 border border-[var(--ink)]/20">
              <div>
                <span className="text-[var(--muted)] block text-[11px]">
                  رقم الطلب
                </span>
                <strong dir="ltr" className="font-num">
                  {order.id}
                </strong>
              </div>
              <div>
                <span className="text-[var(--muted)] block text-[11px]">
                  الموبايل
                </span>
                <strong dir="ltr" className="font-num">
                  {order.customerPhone}
                </strong>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[var(--muted)] block text-[11px]">
                  الإجمالي
                </span>
                <strong dir="ltr" className="font-num text-[var(--accent)]">
                  {formatNumber(order.total)} EGP
                </strong>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="font-black text-sm">المنتجات المطلوبة:</h2>
              {order.items.map((item, idx) => (
                <div
                  key={`${item.productId}-${idx}`}
                  className="flex items-center justify-between border-b border-[var(--ink)]/15 pb-2"
                >
                  <div>
                    <span dir="ltr" className="font-display text-base block">
                      {item.nameEn}
                    </span>
                    <span dir="ltr" className="font-num text-xs text-[var(--muted)] font-bold">
                      EU {item.size} × {item.qty}
                    </span>
                  </div>
                  <span dir="ltr" className="font-num font-bold">
                    {formatNumber(item.price * item.qty)} EGP
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] bg-[var(--accent)] text-[var(--paper)] font-extrabold text-sm flex items-center justify-center gap-2 hover:opacity-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>إرسال نسخة الأوردر على واتساب</span>
          </a>

          <Link
            href={
              order ? `/track?code=${encodeURIComponent(order.id)}` : "/track"
            }
            className="min-h-[48px] bg-[var(--ink)] text-[var(--paper)] font-extrabold text-sm flex items-center justify-center gap-2 hover:opacity-90"
          >
            <PackageSearch className="w-4 h-4" />
            <span>تتبع حالة الطلب</span>
          </Link>
        </div>

        <div className="text-center pt-1">
          <Link
            href="/shop"
            className="text-xs font-bold text-[var(--muted)] underline underline-offset-4 hover:text-[var(--ink)]"
          >
            العودة إلى المتجر
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-3xl mx-auto px-4 py-12 font-num text-sm">
          جاري تحميل الإيصال...
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
