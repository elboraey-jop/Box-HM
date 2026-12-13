import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | BOX & HM",
};

export default function PrivacyPage() {
  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-3xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4">
          <h1 className="text-3xl sm:text-5xl font-black">سياسة الخصوصية</h1>
        </div>

        <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 sm:p-8 space-y-4 text-sm leading-relaxed font-semibold text-[var(--ink-soft)]">
          <p>
            نحترم خصوصية عملائنا في <strong>BOX &amp; HM</strong>. يتم استخدام
            بيانات الاسم ورقم الهاتف والعنوان فقط لتجهيز الأوردرات وتوصيلها عبر
            شركات الشحن المعتمدة.
          </p>
          <p>
            لا يتم مشاركة بياناتك أو أرقام هواتفك مع أي جهات تسويقية خارجية تحت
            أي ظرف.
          </p>
        </div>
      </div>
    </div>
  );
}
