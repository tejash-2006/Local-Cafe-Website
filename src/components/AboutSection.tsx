import { useState } from 'react';
import { motion } from 'motion/react';
import { CAFE_CONFIG } from '../config/cafeConfig';

export function AboutSection() {
  const [img1Error, setImg1Error] = useState(false);
  const [img2Error, setImg2Error] = useState(false);

  return (
    <section
      id="our-story"
      className="bg-[#F5EFE5] text-[#211D19] py-20 md:py-28 border-b border-[#B9A58C]/35"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F26A21] font-bold">
              {CAFE_CONFIG.about.kicker}
            </p>

            <h2 className="font-mono font-bold tracking-[-0.02em] leading-[1.12] text-[#211D19] text-[clamp(1.85rem,3.3vw,3rem)]">
              {CAFE_CONFIG.about.heading}
            </h2>

            <div className="space-y-5 pt-2 text-[clamp(1rem,1.4vw,1.25rem)] leading-[1.65] text-[#30271F] max-w-[54ch]">
              {CAFE_CONFIG.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Clean unboxed editorial metadata grid */}
            <dl className="pt-8 mt-8 border-t border-[#B9A58C]/45 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {CAFE_CONFIG.about.highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#30271F]/70">
                    {item.label}
                  </dt>
                  <dd className="font-medium text-sm text-[#211D19]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right Asymmetric Dual-Photo Spread */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end"
          >
            <figure className="sm:col-span-7 rounded-2xl overflow-hidden border border-[#B9A58C]/35 bg-[#EAE0D0] aspect-[3/4]">
              {!img1Error ? (
                <img
                  src={CAFE_CONFIG.about.primaryImage}
                  alt={CAFE_CONFIG.about.primaryImageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImg1Error(true)}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center font-mono text-xs text-[#30271F]">
                  LOLO Café Storefront
                </div>
              )}
            </figure>

            <figure className="sm:col-span-5 rounded-2xl overflow-hidden border border-[#B9A58C]/35 bg-[#EAE0D0] aspect-[2/3]">
              {!img2Error ? (
                <img
                  src={CAFE_CONFIG.about.secondaryImage}
                  alt={CAFE_CONFIG.about.secondaryImageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImg2Error(true)}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center font-mono text-xs text-[#30271F]">
                  Fresh Café Table
                </div>
              )}
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
