import type { Metadata, Viewport } from "next";
import { Anton, Cairo, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { CartDrawer } from "@/components/CartDrawer";
import { ToastBanner } from "@/components/ToastBanner";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-num",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "BOX & HM — Men's Sneakers",
  description:
    "متجر BOX & HM للشوزات الرجالي في سمنود — الغربية. توصيل لجميع محافظات مصر مع المعاينة قبل الاستلام.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#EAE6DC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${anton.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans bg-paper-grain text-[var(--ink)] antialiased selection:bg-[var(--accent)] selection:text-[var(--paper)] min-h-screen flex flex-col overflow-x-hidden">
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
