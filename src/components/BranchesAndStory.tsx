import { MapPin, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { STORE_INFO } from "@/data/store";

export function BranchesAndStory() {
  return (
    <section
      id="branches"
      className="relative overflow-hidden py-10 sm:py-16 md:py-20 bg-[var(--paper)] border-b-[1.5px] border-[var(--ink)]"
    >
      <div
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none select-none absolute top-4 left-4 md:left-12 font-display text-[8rem] sm:text-[13rem] md:text-[16rem] leading-none text-stroke-ink-faint"
      >
        05
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 relative z-10">
        <div className="mb-6 sm:mb-10 text-center sm:text-right">
          <h2 className="text-3xl sm:text-5xl font-black text-[var(--ink)]">
            فروعنا في سمنود
          </h2>
          <p className="mt-1.5 text-xs sm:text-base font-bold text-[var(--muted)]">
            نورونا في أي وقت أو اطلبوا أونلاين والتوصيل متاح لكل مصر.
          </p>
        </div>

        {/* Community Stats Horizontal Bar */}
        <div className="border-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] p-4 sm:p-6 mb-5 sm:mb-8 shadow-[4px_4px_0px_var(--accent)] flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5">
          <div className="flex items-center justify-between lg:justify-start gap-4">
            <span className="text-sm font-extrabold text-[var(--accent)]">
              مجتمعنا على السوشيال
            </span>
            <span
              dir="ltr"
              className="font-num text-xs font-bold text-[var(--paper)]/70"
            >
              @sprint.for.shoes
            </span>
          </div>

          <div
            className="grid grid-cols-2 gap-2.5 sm:gap-4 flex-1 max-w-md w-full mx-auto lg:mx-0"
            dir="ltr"
          >
            <div className="border border-[var(--paper)]/20 px-3 py-2 text-center">
              <span className="font-num font-bold text-xl sm:text-2xl text-[var(--paper)] block">
                {STORE_INFO.instagramFollowers}
              </span>
              <span className="text-[11px] font-bold text-[var(--paper)]/70">
                إنستجرام
              </span>
            </div>
            <div className="border border-[var(--paper)]/20 px-3 py-2 text-center">
              <span className="font-num font-bold text-xl sm:text-2xl text-[var(--accent)] block">
                {STORE_INFO.facebookFollowers}
              </span>
              <span className="text-[11px] font-bold text-[var(--paper)]/70">
                فيسبوك
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex gap-2 shrink-0">
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-4 bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--paper)] transition-colors text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <span>إنستجرام</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {STORE_INFO.facebookUrl && (
              <a
                href={STORE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 border border-[var(--paper)]/40 text-[var(--paper)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <span>فيسبوك</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Samannoud Branch */}
        <div className="grid grid-cols-1 gap-2.5 sm:gap-6">
          {STORE_INFO.branches.map((branch) => {
            const waBranch = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
              `السلام عليكم، بسأل على مواعيد وتوافر المقاسات في ${branch.nameAr}`
            )}`;
            return (
              <div
                key={branch.id}
                className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-3 sm:p-6 flex flex-col justify-between gap-3 sm:gap-4 shadow-[3px_3px_0px_var(--ink)] sm:shadow-[4px_4px_0px_var(--ink)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-2 sm:mb-3">
                    <span
                      dir="ltr"
                      className="font-num px-2 py-0.5 bg-[var(--accent)] text-[var(--paper)] text-[10px] sm:text-xs font-bold"
                    >
                      فرع {branch.code}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold text-[var(--muted)]">
                      {branch.cityAr}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-2xl font-black text-[var(--ink)] leading-snug">
                    {branch.nameAr}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 flex items-start gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-bold text-[var(--ink-soft)] leading-relaxed">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)] shrink-0 mt-0.5 sm:mt-1" />
                    <span>{branch.addressAr}</span>
                  </p>
                  <p className="mt-1 sm:mt-1.5 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold text-[var(--muted)]">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                    <span>{branch.hoursAr}</span>
                  </p>
                  <p className="hidden sm:block mt-2 text-xs font-bold text-[var(--accent)]">
                    • {branch.noteAr}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2 pt-2.5 sm:pt-3 border-t border-[var(--ink)]/15">
                  <a
                    href={waBranch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[38px] sm:min-h-[44px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>واتساب</span>
                  </a>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] sm:min-h-[44px] px-3 sm:px-4 border-[1.5px] border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1"
                  >
                    <span>اللوكيشن</span>
                    <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
