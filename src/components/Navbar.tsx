"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/shop", label: "المتجر" },
  { href: "/track", label: "تتبع طلبك" },
  { href: "/about", label: "عنّا" },
  { href: "/contact", label: "الفروع" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlist, user, setCartOpen } = useStore();

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--paper)] border-b-[1.5px] border-[var(--ink)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-2">
        {/* Brand Lockup */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 min-h-[44px]"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border-[1.5px] border-[var(--ink)] bg-[var(--ink)] overflow-hidden shrink-0">
            <Image
              src="/logo.jpg"
              alt="BOX & HM"
              width={40}
              height={40}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-none" dir="ltr">
            <span className="font-display text-base md:text-lg tracking-wider text-[var(--ink)]">
              BOX &amp; HM
            </span>
            <span className="font-num text-[10px] font-semibold tracking-wider text-[var(--muted)]">
              MEN&apos;S SNEAKERS
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-extrabold py-2 transition-colors ${
                  active
                    ? "text-[var(--accent)]"
                    : "text-[var(--ink)] hover:text-[var(--accent)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label="المفضلة"
            className="hidden sm:inline-flex relative items-center justify-center w-10 h-10 border border-[var(--ink)]/30 bg-[var(--paper-alt)] hover:border-[var(--ink)] transition-colors"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span
                dir="ltr"
                className="font-num absolute -top-1.5 -left-1.5 min-w-[18px] h-[18px] px-1 bg-[var(--accent)] text-[var(--paper)] text-[10px] font-bold rounded-full flex items-center justify-center"
              >
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link
            href={user ? "/profile" : "/login"}
            aria-label={user ? "حسابي" : "تسجيل الدخول"}
            className="inline-flex items-center gap-1.5 h-10 px-2.5 sm:px-3 border border-[var(--ink)]/30 bg-[var(--paper-alt)] hover:border-[var(--ink)] transition-colors text-xs font-bold"
          >
            <User className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline max-w-[84px] truncate">
              {user ? user.name.split(" ")[0] : "حسابي"}
            </span>
          </Link>

          {/* Mini-Cart */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 px-3 sm:px-3.5 h-10 min-w-[44px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors font-bold text-xs sm:text-sm cursor-pointer"
            aria-label="فتح السلة"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">السلة</span>
            <span
              className="font-num text-xs font-bold bg-[var(--accent)] text-[var(--paper)] px-1.5 py-0.5 leading-none border border-[var(--paper)]/30"
              dir="ltr"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
