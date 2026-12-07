import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative bg-[#30271F] text-[#F5EFE5] pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      {/* Subtle ambient background video layer with reduced-motion fallback */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={CAFE_CONFIG.hero.heroVideoPoster}
          aria-hidden="true"
          className="w-full h-full object-cover motion-reduce:hidden"
        >
          <source src={CAFE_CONFIG.hero.heroVideo} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#30271F]/80 via-[#30271F]/70 to-[#30271F]"
        />
      </div>

      <div className="relative max-w-[1320px] mx-auto px-5 md:px-10">
        {/* Top unboxed location & hours strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tracking-wider uppercase text-[#B9A58C] mb-8 md:mb-10"
        >
          <span className="text-[#E8C76A]">{CAFE_CONFIG.location.neighborhood}</span>
          <span aria-hidden="true">·</span>
          <span>{CAFE_CONFIG.hours.summary}</span>
        </motion.div>

        {/* Main 12-column editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left 7 columns: Expressive Headline + Copy + CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono font-bold tracking-[-0.03em] leading-[1.03] text-[#F5EFE5] text-[clamp(2.5rem,5.2vw,4.5rem)]"
              >
                {CAFE_CONFIG.hero.headlineLines.map((line, i) => (
                  <span
                    key={line}
                    className={`block ${i === 2 ? 'text-[#F26A21]' : ''}`}
                  >
                    {line}
                  </span>
                ))}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 md:mt-8 text-[clamp(1.125rem,1.8vw,1.45rem)] leading-[1.45] text-[#F5EFE5]/90 max-w-[44ch] font-normal"
              >
                {CAFE_CONFIG.hero.supportingText}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 pt-8 border-t border-[#B9A58C]/20 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#our-story')}
                className="inline-flex items-center gap-2 min-h-[44px] bg-[#F26A21] hover:bg-[#E8C76A] text-[#211D19] font-mono text-xs md:text-sm font-bold uppercase tracking-[0.06em] px-6 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{CAFE_CONFIG.hero.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#find-us')}
                className="inline-flex items-center gap-2 min-h-[44px] border border-[#B9A58C]/45 hover:border-[#F26A21] text-[#F5EFE5] hover:text-[#F26A21] font-mono text-xs md:text-sm font-bold uppercase tracking-[0.06em] px-6 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{CAFE_CONFIG.hero.secondaryCta}</span>
              </button>
            </motion.div>
          </div>

          {/* Right 5 columns: Editorial Framed LOLO Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#B9A58C]/25 bg-[#211D19] aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[280px]">
              {!heroImgFailed ? (
                <img
                  src={CAFE_CONFIG.hero.heroPhoto}
                  alt={CAFE_CONFIG.hero.heroPhotoAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#30271F] to-[#211D19]">
                  <span className="font-mono text-sm text-[#B9A58C]">
                    LOLO Café · Jhunsi
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#211D19]/85 via-[#211D19]/15 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#E8C76A]">
                    Served Warm in Jhunsi
                  </p>
                  <p className="text-sm text-[#F5EFE5] font-medium">
                    Kulhad Coffee &amp; Fresh Café Plates
                  </p>
                </div>
              </div>
            </div>

            {/* Compact secondary strip with official LOLO mark & hours */}
            <div className="rounded-xl border border-[#B9A58C]/20 bg-[#211D19]/70 px-4 py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={CAFE_CONFIG.brand.markCream}
                  alt="LOLO Café emblem"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 object-contain shrink-0"
                />
                <div className="text-xs leading-snug">
                  <p className="font-mono font-bold text-[#F5EFE5]">
                    {CAFE_CONFIG.brand.fullName}
                  </p>
                  <p className="text-[#B9A58C]">{CAFE_CONFIG.location.shortAddress}</p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#E8C76A] whitespace-nowrap shrink-0 tabular-nums">
                9 AM – 10 PM
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
