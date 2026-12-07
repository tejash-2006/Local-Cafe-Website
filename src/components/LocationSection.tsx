import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Clock, Copy, MapPin, Navigation, Phone } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_CONFIG.location.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="find-us"
      className="bg-[#30271F] text-[#F5EFE5] py-20 md:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left 5 Columns: Address, Hours, Phone & Directions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E8C76A] font-bold">
                Location · {CAFE_CONFIG.location.neighborhood}
              </p>
              <h2 className="font-mono font-bold tracking-[-0.02em] leading-[1.12] text-[#F5EFE5] text-[clamp(1.85rem,3.3vw,3rem)]">
                FIND YOUR WAY TO LOLO.
              </h2>
            </div>

            <div className="space-y-6 border-t border-[#B9A58C]/25 pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#F26A21] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#B9A58C]">
                    Address
                  </p>
                  <p className="text-base leading-relaxed text-[#F5EFE5]">
                    {CAFE_CONFIG.location.fullAddress}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-mono text-[#E8C76A] hover:text-[#F26A21] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#F26A21] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#B9A58C]">
                    Opening Hours
                  </p>
                  <p className="text-base text-[#F5EFE5] tabular-nums">
                    {CAFE_CONFIG.hours.short}
                  </p>
                  <p className="text-xs text-[#B9A58C]">
                    Open every day including weekends
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#F26A21] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#B9A58C]">
                    Phone
                  </p>
                  <a
                    href={CAFE_CONFIG.contact.phoneHref}
                    className="text-base text-[#F5EFE5] hover:text-[#F26A21] transition-colors tabular-nums inline-block"
                  >
                    {CAFE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={CAFE_CONFIG.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto bg-[#F26A21] hover:bg-[#E8C76A] text-[#211D19] font-mono text-xs md:text-sm font-bold uppercase tracking-[0.06em] px-6 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>

          {/* Right 7 Columns: Embedded Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#B9A58C]/30 bg-[#211D19] min-h-[360px] lg:min-h-[460px] flex-1">
              <iframe
                title="LOLO Café Location Map in Jhunsi, Prayagraj"
                src={CAFE_CONFIG.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] lg:min-h-[460px] border-0"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
