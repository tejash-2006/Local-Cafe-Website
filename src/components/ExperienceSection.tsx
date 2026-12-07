import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Image as ImageIcon } from 'lucide-react';
import { CAFE_CONFIG, ExperienceItem } from '../config/cafeConfig';

function ExperienceRow({
  item,
  reversed,
}: {
  item: ExperienceItem;
  reversed: boolean;
}) {
  const [showReel, setShowReel] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-12 md:pt-16 border-t border-[#B9A58C]/20"
    >
      {/* Editorial Copy Column */}
      <div
        className={`lg:col-span-6 space-y-5 ${
          reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="flex items-baseline gap-4">
          <span className="font-mono font-bold text-[clamp(2.75rem,5vw,4.5rem)] leading-none tracking-tight text-[#F26A21] tabular-nums">
            {item.number}
          </span>
          <span aria-hidden="true" className="font-mono text-2xl text-[#B9A58C]">
            —
          </span>
          <h3 className="font-mono font-bold text-lg md:text-2xl tracking-[0.04em] text-[#F5EFE5]">
            {item.title}
          </h3>
        </div>

        <p className="text-[clamp(1.25rem,2vw,1.65rem)] leading-[1.35] text-[#E8C76A] font-medium max-w-[38ch]">
          {item.subtitle}
        </p>

        <p className="text-base leading-[1.65] text-[#F5EFE5]/80 max-w-[52ch]">
          {item.description}
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => setShowReel((prev) => !prev)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#B9A58C]/35 hover:border-[#F26A21] text-xs font-mono uppercase tracking-[0.08em] text-[#F5EFE5] hover:text-[#F26A21] transition-colors cursor-pointer whitespace-nowrap"
          >
            {showReel ? (
              <>
                <ImageIcon className="w-4 h-4" aria-hidden="true" />
                <span>View Still Photo</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Watch Behind-the-Bar Reel</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Media Column */}
      <div
        className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <div
          className={`relative rounded-2xl overflow-hidden border border-[#B9A58C]/25 bg-[#211D19] ${
            showReel ? 'aspect-video' : `${item.aspectClass} max-h-[520px] w-full`
          }`}
        >
          {showReel ? (
            <video
              key={item.videoSrc}
              src={item.videoSrc}
              poster={item.videoPoster}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full h-full object-cover"
            />
          ) : !imgError ? (
            <img
              src={item.photoSrc}
              alt={item.photoAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full min-h-[280px] flex items-center justify-center p-6 text-center font-mono text-xs text-[#B9A58C]">
              {item.number} — {item.title}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#30271F] text-[#F5EFE5] py-20 md:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="max-w-[780px] space-y-4 mb-12 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E8C76A] font-bold">
            {CAFE_CONFIG.experience.kicker}
          </p>
          <h2 className="font-mono font-bold tracking-[-0.02em] leading-[1.12] text-[#F5EFE5] text-[clamp(1.85rem,3.3vw,3rem)]">
            {CAFE_CONFIG.experience.heading}
          </h2>
        </div>

        <div className="space-y-14 md:space-y-20">
          {CAFE_CONFIG.experience.items.map((item, idx) => (
            <ExperienceRow
              key={item.number}
              item={item}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
