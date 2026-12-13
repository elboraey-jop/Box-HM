import Link from "next/link";
import Image from "next/image";
import { ExternalLink, MessageCircle, Send } from "lucide-react";
import { STORE_INFO } from "@/data/store";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)] pt-8 sm:pt-10 pb-24 md:pb-10 border-t-2 border-[var(--ink)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 pb-7 border-b border-[var(--paper)]/20">
          {/* Brand — Centered on Mobile */}
          <div className="lg:col-span-4 flex flex-col items-center text-center lg:items-start lg:text-right">
            <Link href="/" className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-full border border-[var(--paper)]/40 overflow-hidden bg-[var(--ink)]">
                <Image
                  src="/logo.jpg"
                  alt="BOX & HM"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-right">
                <span
                  dir="ltr"
                  className="font-display text-2xl tracking-wider block leading-none"
                >
                  BOX &amp; HM
                </span>
                <span className="text-xs text-[var(--paper)]/70 font-bold">
                  شوزات رجالي · سمنود
                </span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-[var(--paper)]/70 leading-relaxed max-w-sm">
              وجهتك الأولى للشوزات الرجالي في سمنود والغربية، مع توصيل سريع
              ومعاينة كاملة لكل محافظات مصر.
            </p>
          </div>

          {/* Link Columns Side-by-Side (2 columns even on mobile) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 text-center sm:text-right">
            <div>
              <h3 className="text-xs font-extrabold text-[var(--accent)] mb-2.5">
                التسوق
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm font-bold text-[var(--paper)]/80">
                <li>
                  <Link href="/shop" className="hover:text-[var(--accent)]">
                    كل الشوزات
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-[var(--accent)]">
                    المفضلة
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-[var(--accent)]">
                    سلة المشتريات
                  </Link>
                </li>
                <li>
                  <Link href="/track" className="hover:text-[var(--accent)]">
                    تتبع أوردرك
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="hover:text-[var(--accent)]">
                    حسابي وطلباتي
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold text-[var(--accent)] mb-2.5">
                معلومات
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm font-bold text-[var(--paper)]/80">
                <li>
                  <Link href="/about" className="hover:text-[var(--accent)]">
                    عن المتجر
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[var(--accent)]">
                    الفروع والتواصل
                  </Link>
                </li>
                <li>
                  <Link
                    href="/refund-policy"
                    className="hover:text-[var(--accent)]"
                  >
                    الاستبدال والاسترجاع
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[var(--accent)]">
                    الخصوصية
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[var(--accent)]">
                    الشروط والأحكام
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Socials & WhatsApp */}
          <div className="lg:col-span-4 text-center lg:text-right">
            <h3 className="text-xs font-extrabold text-[var(--accent)] mb-3">
              تواصل معنا
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-3 bg-[var(--accent)] text-[var(--paper)] font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90"
              >
                <MessageCircle className="w-4 h-4" />
                <span dir="ltr" className="font-num">
                  {STORE_INFO.whatsappDisplay}
                </span>
              </a>
              <a
                href={STORE_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-3 border border-[var(--paper)]/30 text-[var(--paper)] font-bold text-xs flex items-center justify-center gap-1.5 hover:border-[var(--accent)]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>قناة الأسعار</span>
              </a>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-3 border border-[var(--paper)]/30 text-[var(--paper)] font-bold text-xs flex items-center justify-center gap-1.5 hover:border-[var(--accent)]"
              >
                <span>إنستجرام</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={STORE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-3 border border-[var(--paper)]/30 text-[var(--paper)] font-bold text-xs flex items-center justify-center gap-1.5 hover:border-[var(--accent)]"
              >
                <span>فيسبوك</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div
          className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-[var(--paper)]/55 font-num font-semibold text-center"
          dir="ltr"
        >
          <span>© 2026 BOX &amp; HM · MEN&apos;S SNEAKERS</span>
          <span>SAMANNOUD, GHARBIYA — EGYPT</span>
        </div>
      </div>
    </footer>
  );
}
