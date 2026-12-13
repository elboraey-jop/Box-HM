"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Heart,
  Home,
  LayoutGrid,
  PackageSearch,
  ShoppingBag,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

type TabId = "home" | "shop" | "wishlist" | "track" | "cart";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlist, cartOpen, setCartOpen } = useStore();

  const [compact, setCompact] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 90 && y > lastY.current + 6) {
        setCompact(true);
      } else if (y < 70 || y < lastY.current - 6) {
        setCompact(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeTab: TabId = cartOpen ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/checkout")
    ? "cart"
    : pathname.startsWith("/shop")
    ? "shop"
    : pathname.startsWith("/wishlist")
    ? "wishlist"
    : pathname.startsWith("/track")
    ? "track"
    : "home";

  const linkTabs: {
    id: Exclude<TabId, "cart">;
    href: string;
    label: string;
    icon: typeof Home;
    badge?: number;
  }[] = [
    { id: "home", href: "/", label: "الرئيسية", icon: Home },
    { id: "shop", href: "/shop", label: "المتجر", icon: LayoutGrid },
    {
      id: "wishlist",
      href: "/wishlist",
      label: "المفضلة",
      icon: Heart,
      badge: wishlist.length,
    },
    { id: "track", href: "/track", label: "تتبع", icon: PackageSearch },
  ];

  return (
    <nav
      aria-label="التنقل السريع للموبايل"
      className="md:hidden fixed bottom-3.5 inset-x-3 z-40 pointer-events-none pb-[env(safe-area-inset-bottom)]"
    >
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{
          y: compact ? 5 : 0,
          scale: compact ? 0.96 : 1,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="pointer-events-auto mx-auto max-w-[400px] rounded-full bg-[#111111]/95 border border-white/15 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.42)]"
      >
        <div className="grid grid-cols-5 gap-1">
          {linkTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => {
                  if (cartOpen) setCartOpen(false);
                }}
                className="relative flex items-center justify-center rounded-full py-2 min-h-[48px]"
              >
                {active && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_4px_12px_rgba(184,29,36,0.45)]"
                  />
                )}
                <motion.div
                  whileTap={{ scale: 0.88 }}
                  className={`relative z-10 flex flex-col items-center justify-center gap-0.5 transition-colors ${
                    active ? "text-[var(--paper)]" : "text-[var(--paper)]/70"
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={2.2} />
                    {typeof tab.badge === "number" && tab.badge > 0 && (
                      <motion.span
                        key={tab.badge}
                        initial={{ scale: 0.6 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 20 }}
                        dir="ltr"
                        className={`font-num absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 text-[9px] font-bold rounded-full flex items-center justify-center border border-[#111111] ${
                          active
                            ? "bg-[var(--ink)] text-[var(--paper)]"
                            : "bg-[var(--accent)] text-[var(--paper)]"
                        }`}
                      >
                        {tab.badge}
                      </motion.span>
                    )}
                  </div>
                  <span className="text-[10px] font-bold leading-none">
                    {tab.label}
                  </span>
                </motion.div>
              </Link>
            );
          })}

          {/* Interactive Cart Tab */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center justify-center rounded-full py-2 min-h-[48px] cursor-pointer"
          >
            {activeTab === "cart" && (
              <motion.span
                layoutId="mobile-nav-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_4px_12px_rgba(184,29,36,0.45)]"
              />
            )}
            <motion.div
              whileTap={{ scale: 0.88 }}
              className={`relative z-10 flex flex-col items-center justify-center gap-0.5 transition-colors ${
                activeTab === "cart"
                  ? "text-[var(--paper)]"
                  : "text-[var(--paper)]/70"
              }`}
            >
              <div className="relative">
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={2.2} />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    dir="ltr"
                    className={`font-num absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 text-[9px] font-bold rounded-full flex items-center justify-center border border-[#111111] ${
                      activeTab === "cart"
                        ? "bg-[var(--ink)] text-[var(--paper)]"
                        : "bg-[var(--accent)] text-[var(--paper)]"
                    }`}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </div>
              <span className="text-[10px] font-bold leading-none">السلة</span>
            </motion.div>
          </button>
        </div>
      </motion.div>
    </nav>
  );
}
