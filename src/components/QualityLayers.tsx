"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface QualityLayer {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

const LAYERS: QualityLayer[] = [
  {
    index: "01",
    title: "خامات مختارة بعناية",
    subtitle: "فحص كل قطعة",
    description:
      "كل شوز بيتفرز قبل ما يدخل الفروع أو يطلع شحن: شمواه ناعم، جلد مرن مش بيتكسر مع اللبس، وخياطة نظيفة بدون أي زوائد.",
    tags: ["جلد مرن", "شمواه ناعم", "وزن متوازن", "بوكس كامل"],
  },
  {
    index: "02",
    title: "نعل مريح للمشي اليومي",
    subtitle: "راحة طول اليوم",
    description:
      "بنركز على راحة الفرش الداخلي ومرونة النعل السفلي عشان تلبس الشوز للجامعة أو الشغل أو المشاوير الطويلة من غير أي تعب.",
    tags: ["فرش مبطن", "نعل مرن", "تهوية ممتازة", "مضاد للانزلاق"],
  },
  {
    index: "03",
    title: "المعاينة الكاملة قبل الاستلام",
    subtitle: "اطلب وأنت مطمن",
    description:
      "حقك تفتح البوكس قدام المندوب، تتأكد من المقاس والخامة واللون قبل ما تدفع جنيه واحد — ولو في أي اختلاف، الاستبدال فوري.",
    tags: ["افتح واتأكد", "استبدال مقاس", "ضمان المحل"],
  },
  {
    index: "04",
    title: "شحن سريع لكل محافظات مصر",
    subtitle: "من سمنود لباب بيتك",
    description:
      "تجهيز الأوردر في نفس اليوم، وشحن سريع لباب البيت في الدلتا خلال 24 ساعة وللقاهرة والجيزة والمحافظات خلال 48 إلى 72 ساعة.",
    tags: ["الدلتا 24 ساعة", "القاهرة والجيزة 48 ساعة", "توصيل لباب البيت"],
  },
];

export function QualityLayers() {
  const [activeIndex, setActiveIndex] = useState<string>("01");

  return (
    <section
      id="layers"
      className="relative overflow-hidden bg-[var(--ink)] text-[var(--paper)] py-12 sm:py-16 md:py-20 border-b-[1.5px] border-[var(--ink)]"
    >
      <div
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none select-none absolute top-4 left-4 md:left-12 font-display text-[8rem] sm:text-[13rem] md:text-[16rem] leading-none text-stroke-paper"
      >
        03
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 relative z-10">
        <div className="mb-8 sm:mb-10 max-w-2xl text-center sm:text-right mx-auto sm:mx-0">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black leading-tight">
            ليه تختار{" "}
            <span dir="ltr" className="text-[var(--accent)]">
              BOX &amp; HM
            </span>
            ؟
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--paper)]/75 font-medium leading-relaxed">
            اضغط على أي ميزة عشان تشوف معايير الشغل اللي بنسلمهولك في كل أوردر.
          </p>
        </div>

        <div className="border-t border-[var(--paper)]/25">
          {LAYERS.map((layer) => {
            const isOpen = activeIndex === layer.index;
            return (
              <div
                key={layer.index}
                className={`border-b border-[var(--paper)]/25 transition-colors duration-200 ${
                  isOpen
                    ? "bg-[var(--accent)] text-[var(--paper)]"
                    : "bg-[var(--ink)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? "" : layer.index)}
                  className="w-full px-3 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 text-right cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span
                      dir="ltr"
                      className={`font-num text-xs font-bold px-2 py-0.5 leading-none ${
                        isOpen
                          ? "bg-[var(--ink)] text-[var(--paper)]"
                          : "bg-[var(--accent)] text-[var(--paper)]"
                      }`}
                    >
                      {layer.index}
                    </span>
                    <span className="text-sm sm:text-lg font-black">
                      {layer.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline text-xs font-bold opacity-80">
                      {layer.subtitle}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-8 pb-6 pt-2 space-y-3 max-w-3xl">
                    <p className="text-xs sm:text-sm text-[var(--paper)]/95 leading-relaxed font-medium">
                      {layer.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {layer.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 border border-[var(--paper)]/60 bg-[var(--ink)]/20 text-[11px] font-bold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
