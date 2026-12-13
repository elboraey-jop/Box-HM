import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الشروط والأحكام | BOX & HM",
};

export default function TermsPage() {
  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-3xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4">
          <h1 className="text-3xl sm:text-5xl font-black">الشروط والأحكام</h1>
        </div>

        <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 sm:p-8 space-y-4 text-sm leading-relaxed font-semibold text-[var(--ink-soft)]">
          <p>
            <span dir="ltr" className="font-num">1.</span> جميع المنتجات
            المعروضة في متجر BOX &amp; HM هي شوزات رجالي مختارة بعناية وموضح
            مواصفات وسعر كل موديل بشكل صريح.
          </p>
          <p>
            <span dir="ltr" className="font-num">2.</span> الأسعار بعملة{" "}
            <span dir="ltr" className="font-num">EGP</span>، ويتم احتساب رسوم
            الشحن حسب المحافظة أو مجاناً عند تجاوز الحد المعلن للطلبات.
          </p>
          <p>
            <span dir="ltr" className="font-num">3.</span> مدة التوصيل المتوقعة
            داخل الدلتا <span dir="ltr" className="font-num">24–48</span> ساعة،
            وللقاهرة والمحافظات من{" "}
            <span dir="ltr" className="font-num">48</span> إلى{" "}
            <span dir="ltr" className="font-num">72</span> ساعة عمل.
          </p>
        </div>
      </div>
    </div>
  );
}
