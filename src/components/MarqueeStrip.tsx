import { CAFE_CONFIG } from '../config/cafeConfig';

export function MarqueeStrip() {
  const repeated = [...CAFE_CONFIG.marqueePhrases, ...CAFE_CONFIG.marqueePhrases];

  return (
    <div
      aria-label="Café highlights ticker"
      className="marquee-wrap bg-[#F26A21] text-[#211D19] border-y border-[#211D19]/15 py-3 overflow-hidden select-none"
    >
      <div className="animate-lolo-marquee flex items-center gap-8">
        {repeated.map((phrase, idx) => (
          <div key={`${phrase}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-mono text-xs md:text-sm font-bold uppercase tracking-[0.12em] whitespace-nowrap">
              {phrase}
            </span>
            <span aria-hidden="true" className="font-mono text-sm">
              /
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
