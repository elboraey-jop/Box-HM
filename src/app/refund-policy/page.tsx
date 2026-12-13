import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سياسة الاستبدال والاسترجاع | BOX & HM",
};

export default function RefundPolicyPage() {
  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-3xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4">
          <h1 className="text-3xl sm:text-5xl font-black">
            سياسة المعاينة والاستبدال
          </h1>
        </div>

        <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 sm:p-8 space-y-5 text-sm leading-relaxed font-semibold text-[var(--ink-soft)]">
          <div>
            <h2 className="text-lg font-black text-[var(--ink)] mb-1">
              <span dir="ltr" className="font-num">1.</span> حق المعاينة الكاملة أمام المندوب
            </h2>
            <p>
              يحق للعميل فتح الشحنة ومعاينة الشوز والتأكد من المقاس والخامة
              واللون أمام مندوب الشحن قبل دفع أي مبلغ. في حالة وجود أي اختلاف
              عن الطلب، يحق للعميل عدم الاستلام بدون مصاريف إضافية.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-black text-[var(--ink)] mb-1">
              <span dir="ltr" className="font-num">2.</span> استبدال المقاس خلال{" "}
              <span dir="ltr" className="font-num">48</span> ساعة
            </h2>
            <p>
              إذا كان المقاس غير مناسب بعد الاستلام، يمكنك طلب استبدال المقاس
              خلال <span dir="ltr" className="font-num">48</span> ساعة عبر الواتساب (
              <span dir="ltr" className="font-num">01064445727</span>) أو في فروعنا
              بسمنود، بشرط أن يكون الشوز بحالته الجديدة وبالبوكس والملحقات كاملة
              دون استخدام خارجي.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-black text-[var(--ink)] mb-1">
              <span dir="ltr" className="font-num">3.</span> عيوب الصناعة
            </h2>
            <p>
              في حال وجود أي عيب صناعة ظاهر، يتحمل متجر BOX &amp; HM تكاليف
              الشحن والاستبدال بالكامل.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
