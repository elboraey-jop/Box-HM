import type { Metadata } from "next";
import Link from "next/link";
import { BranchesAndStory } from "@/components/BranchesAndStory";
import { QualityLayers } from "@/components/QualityLayers";

export const metadata: Metadata = {
  title: "عن BOX & HM | قصتنا ومعايير الجودة",
  description:
    "تعرف على قصة BOX & HM في سمنود — الغربية ومعايير اختيار الشوزات الرجالي والفحص قبل الشحن.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="py-10 sm:py-16 border-b-[1.5px] border-[var(--ink)]">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 space-y-5">
          <h1 className="text-3xl sm:text-6xl font-black leading-tight">
            من سمنود لكل شاب في مصر بيدوّر على شوز يشرّف.
          </h1>
          <p className="text-sm sm:text-lg text-[var(--muted)] font-semibold leading-relaxed max-w-3xl">
            بدأنا في سمنود بمحافظة الغربية بهدف واضح: نوفر أقوى
            موديلات الشوزات الرجالي بخامات عالية وتقفيل نظيف تستحمل المشي
            اليومي، وبأسعار حقيقية مع حق المعاينة الكاملة قبل ما تدفع جنيه.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex px-6 py-3 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-sm font-extrabold"
            >
              تصفح الكولكشن الآن ←
            </Link>
          </div>
        </div>
      </section>

      <QualityLayers />
      <BranchesAndStory />
    </div>
  );
}
