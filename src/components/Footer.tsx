import { CAFE_CONFIG } from '../config/cafeConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#30271F] text-[#F5EFE5] pt-16 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#B9A58C]/20">
          {/* Brand Logo + Short Statement */}
          <div className="md:col-span-5 space-y-5">
            <img
              src={CAFE_CONFIG.brand.logoCream}
              alt="LOLO Café Logo"
              referrerPolicy="no-referrer"
              className="h-24 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-[#B9A58C] max-w-[40ch]">
              {CAFE_CONFIG.footer.statement}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#E8C76A]">
              Explore
            </p>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2">
              {CAFE_CONFIG.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#F5EFE5]/85 hover:text-[#F26A21] transition-colors w-fit"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Visit & Connect */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#E8C76A]">
              Visit &amp; Connect
            </p>
            <p className="text-[#F5EFE5]/85 leading-relaxed">
              {CAFE_CONFIG.location.fullAddress}
            </p>
            <p className="font-mono text-xs text-[#B9A58C] tabular-nums">
              {CAFE_CONFIG.hours.summary}
            </p>
            <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2">
              <a
                href={CAFE_CONFIG.contact.phoneHref}
                className="font-mono text-xs text-[#F5EFE5] hover:text-[#F26A21] transition-colors tabular-nums"
              >
                {CAFE_CONFIG.contact.phoneDisplay}
              </a>
              <a
                href={CAFE_CONFIG.contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#F5EFE5] hover:text-[#F26A21] transition-colors"
              >
                {CAFE_CONFIG.contact.instagramHandle}
              </a>
              <a
                href={CAFE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#F5EFE5] hover:text-[#F26A21] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B9A58C]">
          <p className="font-mono">
            © {year} {CAFE_CONFIG.footer.copyrightName}. All rights reserved.
          </p>
          <p className="font-mono">{CAFE_CONFIG.location.neighborhood}</p>
        </div>
      </div>
    </footer>
  );
}
