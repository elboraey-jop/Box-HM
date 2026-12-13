"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  MessageCircle,
  Package,
  PackageSearch,
  Search,
  Truck,
} from "lucide-react";
import { useStore, type OrderStatus } from "@/context/StoreContext";
import { formatNumber, STORE_INFO } from "@/data/store";

const TIMELINE_STEPS: { key: OrderStatus; label: string; desc: string }[] = [
  { key: "received", label: "تم استلام الطلب", desc: "اتسجل طلبك بنجاح" },
  { key: "inspecting", label: "فحص الجودة والتقفيل", desc: "بنراجع المقاس والخامة" },
  { key: "shipping", label: "مع المندوب للشحن", desc: "الشحنة في طريقها لعنوانك" },
  { key: "delivered", label: "تم التسليم", desc: "استلمت الشوز بعد المعاينة" },
];

const STATUS_INDEX: Record<OrderStatus, number> = {
  received: 0,
  inspecting: 1,
  shipping: 2,
  delivered: 3,
};

function TrackContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") || "";
  const { orders, findOrders } = useStore();

  const [query, setQuery] = useState(initialCode || "BHM-1042");
  const [searched, setSearched] = useState(true);

  useEffect(() => {
    if (initialCode) {
      setQuery(initialCode);
      setSearched(true);
    }
  }, [initialCode]);

  const matches = searched ? findOrders(query) : [];
  const activeOrder = matches[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <div className="py-7 sm:py-12">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4">
          <h1 className="text-3xl sm:text-5xl font-black">تتبع حالة أوردرك</h1>
          <p className="text-xs sm:text-sm text-[var(--muted)] font-semibold mt-1">
            اكتب رقم الأوردر (مثال:{" "}
            <span dir="ltr" className="font-num font-bold">
              BHM-1042
            </span>
            ) أو رقم الموبايل عشان تعرف شحنتك وصلت فين.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-4 space-y-3 shadow-[4px_4px_0px_var(--ink)]"
        >
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--muted)] absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="رقم الأوردر أو رقم الموبايل..."
                className="font-num w-full h-11 pr-9 pl-3 bg-[var(--paper)] border border-[var(--ink)] text-sm focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
            <button
              type="submit"
              className="h-11 px-6 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
            >
              <PackageSearch className="w-4 h-4" />
              <span>بحث عن الطلب</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[var(--muted)]">
              طلبات مسجلة للتجربة:
            </span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  setQuery(o.id);
                  setSearched(true);
                }}
                dir="ltr"
                className="font-num px-2.5 py-1 border border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-[var(--paper)] font-bold cursor-pointer"
              >
                {o.id}
              </button>
            ))}
          </div>
        </form>

        {!activeOrder ? (
          <div className="border-2 border-dashed border-[var(--ink)]/35 bg-[var(--paper-alt)] p-8 text-center space-y-3">
            <Package className="w-10 h-10 text-[var(--muted)] mx-auto" />
            <p className="font-black text-base">مفيش أوردر مطابق للرقم ده</p>
            <p className="text-xs text-[var(--muted)]">
              اتأكد من رقم الطلب أو تواصل معنا على واتساب للمتابعة الفورية.
            </p>
          </div>
        ) : (
          <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 sm:p-7 space-y-6 shadow-[4px_4px_0px_var(--accent)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ink)]/20 pb-4">
              <div>
                <span
                  dir="ltr"
                  className="font-num text-xs font-bold text-[var(--accent)] block"
                >
                  {activeOrder.id} · {activeOrder.createdAt}
                </span>
                <h2 className="text-xl font-black mt-0.5">
                  العميل: {activeOrder.customerName}
                </h2>
                <p className="text-xs text-[var(--muted)] font-bold">
                  {activeOrder.governorate} — {activeOrder.city} (
                  {activeOrder.address})
                </p>
              </div>
              <div className="text-left" dir="ltr">
                <span className="text-xs text-[var(--muted)] block font-bold text-right">
                  الإجمالي
                </span>
                <strong className="font-num text-xl text-[var(--accent)]">
                  {formatNumber(activeOrder.total)} EGP
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              {TIMELINE_STEPS.map((step, idx) => {
                const currentIdx = STATUS_INDEX[activeOrder.status];
                const done = idx <= currentIdx;
                const isCurrent = idx === currentIdx;
                return (
                  <div
                    key={step.key}
                    className={`p-3.5 border-[1.5px] border-[var(--ink)] ${
                      isCurrent
                        ? "bg-[var(--accent)] text-[var(--paper)]"
                        : done
                        ? "bg-[var(--ink)] text-[var(--paper)]"
                        : "bg-[var(--paper)] text-[var(--muted)] opacity-70"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span dir="ltr" className="font-num text-xs font-bold">
                        0{idx + 1}
                      </span>
                      {done ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Truck className="w-4 h-4 opacity-50" />
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-black">
                      {step.label}
                    </h3>
                    <p className="text-[11px] opacity-85 mt-1">{step.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 border-t border-[var(--ink)]/20 pt-4">
              <h3 className="text-sm font-black">تفاصيل الشوزات:</h3>
              {activeOrder.items.map((item, idx) => (
                <div
                  key={`${item.productId}-${idx}`}
                  className="flex items-center justify-between text-xs sm:text-sm bg-[var(--paper)] p-2.5 border border-[var(--ink)]/20"
                >
                  <div>
                    <strong dir="ltr" className="font-display text-base block">
                      {item.nameEn}
                    </strong>
                    <span dir="ltr" className="font-num text-[var(--muted)] font-bold">
                      EU {item.size} × {item.qty}
                    </span>
                  </div>
                  <span dir="ltr" className="font-num font-bold">
                    {formatNumber(item.price * item.qty)} EGP
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `السلام عليكم، بستفسر عن حالة الأوردر رقم ${activeOrder.id}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-xs sm:text-sm font-bold flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>تواصل مع خدمة العملاء بخصوص الطلب</span>
              </a>
              <Link
                href="/shop"
                className="min-h-[44px] px-5 border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-xs sm:text-sm font-bold flex items-center"
              >
                العودة للمتجر
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-12 font-num text-sm">
          جاري تحميل التتبع...
        </div>
      }
    >
      <TrackContent />
    </Suspense>
  );
}
