import { ArrowLeft } from "lucide-react";

const STEPS = [
  {
    num: "01",
    ar: "اختار الشوز",
    desc: "تصفح الموديلات المتاحة واختار اللون والشكل اللي يناسب استايلك.",
  },
  {
    num: "02",
    ar: "حدد مقاسك",
    desc: "اختار مقاسك من EU 40 لـ 46 مع دليل مقاسات بالسنتيمتر عشان تطلب وأنت مطمن.",
  },
  {
    num: "03",
    ar: "أكد الأوردر",
    desc: "أضف للسلة وأتمم طلبك مباشرة أو ابعته على الواتساب في ثواني.",
  },
  {
    num: "04",
    ar: "عاين واستلم",
    desc: "الأوردر يوصلك لحد باب البيت — افتح البوكس وعاين الخامة والمقاس قبل الدفع.",
  },
];

export function OrderSteps() {
  return (
    <section
      id="steps"
      className="py-10 sm:py-14 md:py-18 border-b-[1.5px] border-[var(--ink)] bg-[var(--paper)]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="mb-7 sm:mb-10 text-center sm:text-right">
          <h2 className="text-3xl sm:text-5xl font-black text-[var(--ink)]">
            أوردرك في <span dir="ltr" className="font-num text-[var(--accent)]">4</span> خطوات
          </h2>
          <p className="mt-1.5 text-sm sm:text-base font-bold text-[var(--muted)]">
            خطوات سهلة ومضمونة من لحظة الاختيار لحد باب البيت.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {STEPS.map((step, index) => (
            <div key={step.num} className="relative flex items-stretch">
              <div className="w-full border-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] p-3.5 sm:p-5 flex flex-col justify-between shadow-[3px_3px_0px_var(--ink)]">
                <div>
                  <div className="mb-3">
                    <span
                      dir="ltr"
                      className="inline-block px-2 py-0.5 bg-[var(--ink)] text-[var(--paper)] font-num text-xs font-bold"
                    >
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-xl font-black text-[var(--ink)]">
                    {step.ar}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[var(--muted)] font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center -ml-3.5 mr-1.5 z-10 text-[var(--accent)] shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
