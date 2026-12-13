"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, LogOut, Package, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNumber } from "@/data/store";

export default function ProfilePage() {
  const router = useRouter();
  const { user, logoutDemo, orders, wishlist } = useStore();

  const handleLogout = () => {
    logoutDemo();
    router.push("/");
  };

  return (
    <div className="py-7 sm:py-12">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4 flex flex-wrap items-end justify-between gap-3">
          <h1 className="text-3xl sm:text-5xl font-black">
            {user ? `أهلاً يا ${user.name}` : "حسابي وطلباتي"}
          </h1>

          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="h-10 px-4 border-[1.5px] border-[var(--ink)] bg-[var(--paper-alt)] hover:bg-[var(--ink)] hover:text-[var(--paper)] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>تسجيل خروج</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="h-10 px-5 bg-[var(--ink)] text-[var(--paper)] text-xs font-extrabold flex items-center"
            >
              تسجيل الدخول
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-4 space-y-1">
            <User className="w-5 h-5 text-[var(--accent)]" />
            <span className="text-xs text-[var(--muted)] font-bold block">
              بيانات العضو
            </span>
            <strong className="text-sm block">
              {user
                ? `${user.name} (${user.governorate})`
                : "زائر — سجل لحفظ بياناتك"}
            </strong>
            {user && (
              <span
                dir="ltr"
                className="font-num text-xs text-[var(--muted)] block"
              >
                {user.phone}
              </span>
            )}
          </div>

          <Link
            href="/wishlist"
            className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-4 space-y-1 hover:shadow-[4px_4px_0px_var(--ink)] transition-shadow"
          >
            <Heart className="w-5 h-5 text-[var(--accent)]" />
            <span className="text-xs text-[var(--muted)] font-bold block">
              المفضلة المحفوظة
            </span>
            <strong className="text-lg block">
              <span dir="ltr" className="font-num">
                {wishlist.length}
              </span>{" "}
              موديلات
            </strong>
          </Link>

          <Link
            href="/track"
            className="border-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] p-4 space-y-1 shadow-[4px_4px_0px_var(--accent)]"
          >
            <Package className="w-5 h-5 text-[var(--accent)]" />
            <span className="text-xs text-[var(--paper)]/70 font-bold block">
              إجمالي الطلبات
            </span>
            <strong className="text-lg block">
              <span dir="ltr" className="font-num">
                {orders.length}
              </span>{" "}
              طلب
            </strong>
          </Link>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-black">سجل الطلبات</h2>
          {orders.map((order) => (
            <div
              key={order.id}
              className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    dir="ltr"
                    className="font-num px-2 py-0.5 bg-[var(--ink)] text-[var(--paper)] text-xs font-bold"
                  >
                    {order.id}
                  </span>
                  <span className="px-2 py-0.5 bg-[var(--accent)] text-[var(--paper)] text-[11px] font-bold">
                    {order.status === "received"
                      ? "تم الاستلام"
                      : order.status === "inspecting"
                      ? "جاري الفحص"
                      : order.status === "shipping"
                      ? "في الطريق إليك"
                      : "تم التسليم"}
                  </span>
                </div>
                <p className="text-xs font-bold text-[var(--muted)] mt-1.5">
                  <span dir="ltr" className="font-num">
                    {order.createdAt}
                  </span>{" "}
                  ·{" "}
                  <span dir="ltr" className="font-num">
                    {order.items.length}
                  </span>{" "}
                  موديل · {order.governorate}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span
                  dir="ltr"
                  className="font-num text-base font-bold text-[var(--accent)]"
                >
                  {formatNumber(order.total)} EGP
                </span>
                <Link
                  href={`/track?code=${encodeURIComponent(order.id)}`}
                  className="px-4 py-2 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-xs font-bold"
                >
                  تتبع الطلب
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
