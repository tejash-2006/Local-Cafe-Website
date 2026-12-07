import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#30271F]/95 backdrop-blur-md border-b border-[#B9A58C]/25'
            : 'bg-[#30271F]/70 backdrop-blur-sm border-b border-[#F5EFE5]/10'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Clean single-line brand wordmark + emblem */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#F5EFE5] hover:text-[#F26A21] transition-colors"
            aria-label="LOLO Café Home"
          >
            <img
              src={CAFE_CONFIG.brand.markCream}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-7 w-7 object-contain shrink-0"
            />
            <span className="font-mono text-lg font-bold tracking-[0.08em]">
              {CAFE_CONFIG.brand.name}
            </span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {CAFE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="font-mono text-xs uppercase tracking-[0.08em] text-[#F5EFE5]/85 hover:text-[#F26A21] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#F26A21]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#find-us"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#find-us');
              }}
              className="hidden md:inline-flex items-center gap-1.5 bg-[#F26A21] hover:bg-[#E8C76A] text-[#211D19] font-mono text-xs font-bold uppercase tracking-[0.08em] px-4 py-2.5 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>Visit Us</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-lg border border-[#B9A58C]/35 text-[#F5EFE5] hover:border-[#F26A21] hover:text-[#F26A21] transition-colors font-mono text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 md:hidden bg-[#30271F] text-[#F5EFE5] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#B9A58C]/25">
              <div className="flex items-center gap-2.5">
                <img
                  src={CAFE_CONFIG.brand.markCream}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 object-contain"
                />
                <span className="font-mono text-lg font-bold tracking-[0.08em]">
                  {CAFE_CONFIG.brand.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[#B9A58C]/35 text-[#F5EFE5] hover:text-[#F26A21] hover:border-[#F26A21] transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile links">
              {CAFE_CONFIG.navigation.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="flex items-center justify-between min-h-[52px] py-3 border-b border-[#B9A58C]/15 font-mono text-xl text-[#F5EFE5] hover:text-[#F26A21] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#B9A58C] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 space-y-4">
            <div className="text-sm text-[#B9A58C] space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-[#E8C76A]">
                {CAFE_CONFIG.hours.summary}
              </p>
              <p>{CAFE_CONFIG.location.shortAddress}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="#find-us"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#find-us');
                }}
                className="min-h-[44px] inline-flex items-center justify-center bg-[#F26A21] text-[#211D19] font-mono text-xs font-bold uppercase tracking-wider rounded-lg px-4 py-3"
              >
                Visit Us
              </a>
              <a
                href={CAFE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center border border-[#B9A58C]/40 text-[#F5EFE5] font-mono text-xs font-bold uppercase tracking-wider rounded-lg px-4 py-3 hover:border-[#F26A21]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
