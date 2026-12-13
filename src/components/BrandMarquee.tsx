export function BrandMarquee() {
  const items = [
    "NIKE",
    "ADIDAS",
    "NEW BALANCE",
    "AIR JORDAN",
    "ASICS",
    "DIOR",
    "VANS",
  ];

  const track = [...items, ...items];

  const renderGroup = (prefix: string) => (
    <div className="min-w-max shrink-0 flex items-center gap-8 px-4">
      {track.map((item, idx) => (
        <span
          key={`${prefix}-${idx}`}
          className="inline-flex items-center gap-8 font-display text-lg sm:text-2xl tracking-wider text-[var(--paper)] whitespace-nowrap"
        >
          <span>{item}</span>
          <span className="text-[var(--paper)]/75 text-sm">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      dir="ltr"
      className="relative z-20 -mx-2 my-1 overflow-hidden bg-[var(--accent)] border-y-2 border-[var(--ink)] py-2.5 sm:py-3 -rotate-[1.2deg] shadow-[0_4px_0_var(--ink)]"
    >
      <div className="animate-marquee">
        {renderGroup("a")}
        {renderGroup("b")}
      </div>
    </div>
  );
}
