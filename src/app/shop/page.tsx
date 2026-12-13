import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "المتجر | BOX & HM — كل الشوزات الرجالي",
  description:
    "تصفح جميع موديلات الشوزات الرجالي في متجر BOX & HM مع فلترة بالمقاس والبراند والسعر.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 font-mono text-sm">
          Loading sneakers catalog...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
