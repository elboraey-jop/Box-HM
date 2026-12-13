"use client";

import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[var(--ink)] text-[var(--paper)] border-2 border-[var(--accent)] shadow-[0_8px_24px_rgba(0,0,0,0.35)] flex items-center gap-2 text-xs sm:text-sm font-bold whitespace-nowrap">
      <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
}
