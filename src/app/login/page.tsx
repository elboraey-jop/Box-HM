"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { STORE_INFO } from "@/data/store";

export default function LoginPage() {
  const router = useRouter();
  const { user, loginDemo } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState<string>("الغربية");
  const [error, setError] = useState("");

  if (user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-black">
          أنت مسجل دخول بالفعل يا {user.name}
        </h1>
        <Link
          href="/profile"
          className="inline-flex px-6 py-3 bg-[var(--ink)] text-[var(--paper)] font-extrabold text-sm"
        >
          الذهاب لحسابي
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 10) {
      setError("من فضلك أدخل اسمك ورقم موبايل صحيح");
      return;
    }
    setError("");
    loginDemo(name, phone, governorate);
    router.push("/profile");
  };

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-md mx-auto px-3 sm:px-6">
        <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-6 sm:p-8 shadow-[6px_6px_0px_var(--ink)] space-y-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black">
              تسجيل دخول سريع
            </h1>
            <p className="text-xs text-[var(--muted)] font-semibold mt-1">
              سجل برقم موبايلك لمتابعة طلباتك وحفظ بيانات الشحن تلقائياً.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold mb-1">الاسم *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: يوسف أحمد"
                className="w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                رقم الموبايل *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="010xxxxxxxx"
                dir="ltr"
                className="font-num w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">المحافظة</label>
              <select
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                className="w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm font-bold"
              >
                {STORE_INFO.governorates.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p className="text-xs font-bold text-[var(--accent)]">{error}</p>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>دخول لحسابي</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
